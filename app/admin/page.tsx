
"use client";


import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import { createClient } from "@/lib/supabase/client";
import { loadAdminData } from "@/lib/supabase/admin-data";

type Section =
  | "Dashboard"
  | "Bookings"
  | "Service Reports"
  | "Reviews"
  | "Enquiries"
  | "Data Recovery Requests"
  | "Services"
  | "Customers"
  | "Settings";

type Booking = {
  id: string;
  reference: string;
  name: string;
  phone: string;
  service: string;
  location: string;
  serviceMode: string;
  createdAt: string;
  date: string;
  status: "Pending" | "Confirmed" | "Completed" | "Cancelled";
};

type Review = {
  id: string;
  name: string;
  rating: number;
  message: string;
  status: "Approved" | "Pending" | "Hidden";
};

type Enquiry = {
  id: string;
  name: string;
  phone: string;
  email: string;
  subject: string;
  date: string;
  status: "New" | "Read" | "Replied" | "Closed";
};

type DataRecoveryRequest = {
  id: string;
  name: string;
  phone: string;
  email: string;
  device: string;
  issue: string;
  branch: "OMR" | "ECR";
  message: string;
  date: string;
  status:
    | "New"
    | "Under Review"
    | "In Progress"
    | "Completed"
    | "Rejected";
};

type Service = {
  id: string;
  name: string;
  category: string;
  active: boolean;
};

type Customer = {
  id: string;
  name: string;
  phone: string;
  bookings: number;
};

type ReportPeriod = "Monthly" | "Yearly";

const navigation: { name: Section; icon: string }[] = [
  { name: "Dashboard", icon: "▦" },
  { name: "Bookings", icon: "▣" },
  { name: "Service Reports", icon: "▤" },
  { name: "Reviews", icon: "☆" },
  { name: "Enquiries", icon: "✉" },
  { name: "Data Recovery Requests", icon: "▤" },
  { name: "Services", icon: "⚙" },
  { name: "Customers", icon: "♙" },
  { name: "Settings", icon: "☷" },
];

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function formatDate(value: string | null | undefined) {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}

function getIndiaDateParts(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return { year: 0, month: 0 };
  }

  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
  }).formatToParts(date);

  return {
    year: Number(parts.find((part) => part.type === "year")?.value || 0),
    month: Number(parts.find((part) => part.type === "month")?.value || 0),
  };
}

function mapRecoveryStatus(status: string): DataRecoveryRequest["status"] {
  if (status === "Received") return "New";
  if (status === "Unable") return "Rejected";

  if (
    status === "Under Review" ||
    status === "In Progress" ||
    status === "Completed"
  ) {
    return status;
  }

  return "New";
}

function databaseRecoveryStatus(
  status: DataRecoveryRequest["status"]
) {
  if (status === "New") return "Received";
  if (status === "Rejected") return "Unable";

  return status;
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Pending: "bg-amber-50 text-amber-700 border-amber-200",
    Confirmed: "bg-blue-50 text-blue-700 border-blue-200",
    Completed: "bg-green-50 text-green-700 border-green-200",
    Cancelled: "bg-red-50 text-red-700 border-red-200",
    Approved: "bg-green-50 text-green-700 border-green-200",
    Hidden: "bg-gray-100 text-gray-600 border-gray-200",
    New: "bg-amber-50 text-amber-700 border-amber-200",
    Read: "bg-blue-50 text-blue-700 border-blue-200",
    Replied: "bg-green-50 text-green-700 border-green-200",
    Closed: "bg-gray-100 text-gray-600 border-gray-200",
    "Under Review": "bg-blue-50 text-blue-700 border-blue-200",
    "In Progress": "bg-purple-50 text-purple-700 border-purple-200",
    Rejected: "bg-red-50 text-red-700 border-red-200",
  };

  return (
    <span
      className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${
        styles[status] || "bg-gray-100 text-gray-600 border-gray-200"
      }`}
    >
      {status}
    </span>
  );
}

function SectionHeading({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <h2 className="text-2xl font-extrabold tracking-tight text-[#26382B]">
          {title}
        </h2>
        <p className="mt-1 text-sm text-[#7B8577]">{description}</p>
      </div>
      {action}
    </div>
  );
}

export default function AdminPage() {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);

  const now = new Date();

  const [activeSection, setActiveSection] = useState<Section>("Dashboard");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [search, setSearch] = useState("");

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [dataRecoveryRequests, setDataRecoveryRequests] =
    useState<DataRecoveryRequest[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);

  const [notice, setNotice] = useState("");
  const [adminEmail, setAdminEmail] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);
  const [loading, setLoading] = useState(true);
  const [databaseConnected, setDatabaseConnected] = useState(false);
  const [saving, setSaving] = useState(false);

  // Business settings
  const [businessName, setBusinessName] = useState("iFLOW Systems");
  const [businessContact, setBusinessContact] = useState("+91 78240 00011");
  const [settingsSaving, setSettingsSaving] = useState(false);

  // Service report filters
  const [reportPeriod, setReportPeriod] =
    useState<ReportPeriod>("Monthly");
  const [reportMonth, setReportMonth] = useState(String(now.getMonth() + 1));
  const [reportYear, setReportYear] = useState(String(now.getFullYear()));
  const [reportService, setReportService] = useState("All services");
  const [reportBranch, setReportBranch] = useState("All branches");
  const [reportMode, setReportMode] = useState("All modes");
  const [exporting, setExporting] = useState(false);

  const showNotice = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 3000);
  };



  useEffect(() => {
    let active = true;

    const fetchAdminIdentity = async () => {
      try {
        const { data, error } = await supabase.auth.getUser();

        if (!active) return;

        if (error) {
          console.error("Admin identity loading error:", error);
          return;
        }

        setAdminEmail(data.user?.email ?? "");
      } catch (error) {
        console.error("Admin identity loading error:", error);
      }
    };

    const fetchBusinessSettings = async () => {
      const { data, error } = await supabase
        .from("business_settings")
        .select("business_name, contact_number")
        .eq("id", 1)
        .maybeSingle();

      if (!active) return;

      if (error) {
        console.error("Business settings loading error:", error);
        return;
      }

      if (data) {
        setBusinessName(data.business_name || "iFLOW Systems");
        setBusinessContact(data.contact_number || "+91 78240 00011");
      }
    };

    const fetchData = async () => {
      try {
        const data = await loadAdminData(supabase);

        if (!active) return;

        const mappedBookings: Booking[] = data.bookings.map(
          item => ({
            id: item.id,
            reference: item.booking_reference,
            name: item.customer_name,
            phone: item.phone,
            service: item.service_required,
            location: item.branch || "Not specified",
            serviceMode: item.service_mode || "Not specified",
            createdAt: item.created_at || "",
            date: formatDate(item.preferred_date || item.created_at),
            status: item.status,
          })
        );

        const mappedReviews: Review[] = data.reviews.map(
          item => ({
            id: item.id,
            name: item.customer_name,
            rating: item.rating,
            message: item.review,
            status: item.status,
          })
        );

        const mappedEnquiries: Enquiry[] = data.enquiries.map(
          item => ({
            id: item.id,
            name: item.name,
            phone: item.phone,
            email: item.email || "—",
            subject: item.message,
            date: formatDate(item.created_at),
            status: item.status,
          })
        );

        const mappedRecovery: DataRecoveryRequest[] =
          data.dataRecoveryRequests.map(item => ({
            id: item.id,
            name: item.customer_name,
            phone: item.phone,
            email: item.email || "—",
            device: item.storage_device,
            issue: item.problem_type,
            branch: item.branch,
            message: item.message || "",
            date: formatDate(item.created_at),
            status: mapRecoveryStatus(item.status),
          }));

        const mappedServices: Service[] = data.services.map(
          item => ({
            id: item.id,
            name: item.service_name,
            category: item.category || "General",
            active: item.is_active,
          })
        );

        const customerMap = new Map<string, Customer>();

        mappedBookings.forEach((booking) => {
          const key = booking.phone.trim();
          if (!key) return;

          const existing = customerMap.get(key);

          if (existing) {
            existing.bookings += 1;
          } else {
            customerMap.set(key, {
              id: key,
              name: booking.name,
              phone: booking.phone,
              bookings: 1,
            });
          }
        });

        setBookings(mappedBookings);
        setReviews(mappedReviews);
        setEnquiries(mappedEnquiries);
        setDataRecoveryRequests(mappedRecovery);
        setServices(mappedServices);
        setCustomers(Array.from(customerMap.values()));
        setDatabaseConnected(true);
      } catch (error) {
        console.error("Admin database loading error:", error);

        if (active) {
          setDatabaseConnected(false);
          showNotice(
            error instanceof Error
              ? `Database error: ${error.message}`
              : "Unable to load database records."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchAdminIdentity();
    fetchBusinessSettings();
    fetchData();

    return () => {
      active = false;
    };
  }, [supabase]);

  const saveBusinessSettings = async () => {
    const name = businessName.trim();
    const contact = businessContact.trim();

    if (!name || !contact) {
      showNotice("Business name and contact number are required.");
      return;
    }

    if (settingsSaving) return;

    setSettingsSaving(true);

    try {
      const { error } = await supabase
        .from("business_settings")
        .upsert(
          {
            id: 1,
            business_name: name,
            contact_number: contact,
            updated_at: new Date().toISOString(),
          },
          { onConflict: "id" }
        );

      if (error) throw error;

      setBusinessName(name);
      setBusinessContact(contact);
      showNotice("Business settings saved successfully.");
    } catch (error) {
      console.error("Business settings save error:", error);
      showNotice(
        error instanceof Error
          ? `Unable to save settings: ${error.message}`
          : "Unable to save business settings."
      );
    } finally {
      setSettingsSaving(false);
    }
  };

  const handleLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);

    try {
      const { error } = await supabase.auth.signOut();

      if (error) {
        showNotice("Unable to logout. Please try again.");
        setLoggingOut(false);
        return;
      }

      router.replace("/admin/login");
      router.refresh();
    } catch {
      showNotice("Something went wrong. Please try again.");
      setLoggingOut(false);
    }
  };

  const changeSection = (section: Section) => {
    setActiveSection(section);
    setSearch("");
    setMobileMenu(false);
  };

  const updateBookingStatus = async (
    id: string,
    status: Booking["status"]
  ) => {
    if (saving) return;
    setSaving(true);

    try {
      const { data, error } = await supabase
        .from("bookings")
        .update({ status })
        .eq("id", id)
        .select("id")
        .single();

      if (error || !data) {
        throw error || new Error("Booking was not updated.");
      }

      setBookings((current) =>
        current.map((booking) =>
          booking.id === id ? { ...booking, status } : booking
        )
      );

      showNotice("Booking status updated successfully.");
    } catch (error) {
      console.error(error);
      showNotice("Unable to update booking status.");
    } finally {
      setSaving(false);
    }
  };

  const updateReviewStatus = async (
    id: string,
    status: Review["status"]
  ) => {
    try {
      const { data, error } = await supabase
        .from("reviews")
        .update({ status })
        .eq("id", id)
        .select("id")
        .single();

      if (error || !data) {
        throw error || new Error("Review was not updated.");
      }

      setReviews((current) =>
        current.map((review) =>
          review.id === id ? { ...review, status } : review
        )
      );

      showNotice("Review status updated successfully.");
    } catch (error) {
      console.error(error);
      showNotice("Unable to update review status.");
    }
  };

  const deleteReview = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this review?")) {
      return;
    }

    try {
      const { error } = await supabase
        .from("reviews")
        .delete()
        .eq("id", id);

      if (error) throw error;

      setReviews((current) =>
        current.filter((review) => review.id !== id)
      );

      showNotice("Review deleted successfully.");
    } catch (error) {
      console.error(error);
      showNotice("Unable to delete review.");
    }
  };

  const toggleService = async (id: string) => {
    const service = services.find((item) => item.id === id);
    if (!service) return;

    const nextActive = !service.active;

    try {
      const { data, error } = await supabase
        .from("services")
        .update({ is_active: nextActive })
        .eq("id", id)
        .select("id")
        .single();

      if (error || !data) {
        throw error || new Error("Service was not updated.");
      }

      setServices((current) =>
        current.map((item) =>
          item.id === id ? { ...item, active: nextActive } : item
        )
      );

      showNotice("Service visibility updated successfully.");
    } catch (error) {
      console.error(error);
      showNotice("Unable to update service.");
    }
  };

  const updateEnquiryStatus = async (
    id: string,
    status: Enquiry["status"]
  ) => {
    try {
      const { data, error } = await supabase
        .from("enquiries")
        .update({ status })
        .eq("id", id)
        .select("id")
        .single();

      if (error || !data) {
        throw error || new Error("Enquiry was not updated.");
      }

      setEnquiries((current) =>
        current.map((item) =>
          item.id === id ? { ...item, status } : item
        )
      );

      showNotice("Enquiry status updated successfully.");
    } catch (error) {
      console.error(error);
      showNotice("Unable to update enquiry.");
    }
  };

  const updateDataRecoveryStatus = async (
    id: string,
    status: DataRecoveryRequest["status"]
  ) => {
    try {
      const { data, error } = await supabase
        .from("data_recovery_requests")
        .update({ status: databaseRecoveryStatus(status) })
        .eq("id", id)
        .select("id")
        .single();

      if (error || !data) {
        throw error || new Error("Request was not updated.");
      }

      setDataRecoveryRequests((current) =>
        current.map((item) =>
          item.id === id ? { ...item, status } : item
        )
      );

      showNotice("Data recovery status updated successfully.");
    } catch (error) {
      console.error(error);
      showNotice("Unable to update recovery request.");
    }
  };

  const filteredBookings = bookings.filter((item) =>
    `${item.reference} ${item.name} ${item.phone} ${item.service} ${item.location} ${item.serviceMode} ${item.status}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const filteredReviews = reviews.filter((item) =>
    `${item.name} ${item.message} ${item.status}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const filteredEnquiries = enquiries.filter((item) =>
    `${item.name} ${item.email} ${item.subject} ${item.status}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const filteredDataRecoveryRequests = dataRecoveryRequests.filter(
    (item) =>
      `${item.id} ${item.name} ${item.phone} ${item.email} ${item.device} ${item.issue} ${item.branch} ${item.message} ${item.status}`
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  const filteredCustomers = customers.filter((item) =>
    `${item.name} ${item.phone}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const filteredServices = services.filter((item) =>
    `${item.name} ${item.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const pendingBookings = bookings.filter(
    (item) => item.status === "Pending"
  ).length;

  const pendingReviews = reviews.filter(
    (item) => item.status === "Pending"
  ).length;

  const newEnquiries = enquiries.filter(
    (item) => item.status === "New"
  ).length;

  const newDataRecoveryRequests = dataRecoveryRequests.filter(
    (item) => item.status === "New"
  ).length;

  // Report dropdown options
  const reportYears = Array.from(
    new Set([
      now.getFullYear(),
      ...bookings
        .filter((booking) => booking.createdAt)
        .map((booking) => getIndiaDateParts(booking.createdAt).year)
        .filter((year) => year > 0),
    ])
  ).sort((a, b) => b - a);

  const reportServices = Array.from(
    new Set(bookings.map((booking) => booking.service).filter(Boolean))
  ).sort((a, b) => a.localeCompare(b));

  const reportBranches = Array.from(
    new Set(bookings.map((booking) => booking.location).filter(Boolean))
  ).sort((a, b) => a.localeCompare(b));

  const reportModes = Array.from(
    new Set(bookings.map((booking) => booking.serviceMode).filter(Boolean))
  ).sort((a, b) => a.localeCompare(b));

  // Apply selected report filters to booking submission date
  const reportBookings = bookings.filter((booking) => {
    if (!booking.createdAt) return false;

    const parts = getIndiaDateParts(booking.createdAt);

    if (parts.year !== Number(reportYear)) return false;

    if (
      reportPeriod === "Monthly" &&
      parts.month !== Number(reportMonth)
    ) {
      return false;
    }

    if (
      reportService !== "All services" &&
      booking.service !== reportService
    ) {
      return false;
    }

    if (
      reportBranch !== "All branches" &&
      booking.location !== reportBranch
    ) {
      return false;
    }

    if (
      reportMode !== "All modes" &&
      booking.serviceMode !== reportMode
    ) {
      return false;
    }

    return true;
  });

  const serviceSummary = Array.from(
    reportBookings.reduce((map, booking) => {
      map.set(
        booking.service,
        (map.get(booking.service) || 0) + 1
      );
      return map;
    }, new Map<string, number>())
  )
    .map(([service, count]) => ({ service, count }))
    .sort((a, b) => b.count - a.count);

  const reportPeriodLabel =
    reportPeriod === "Monthly"
      ? `${MONTHS[Number(reportMonth) - 1]} ${reportYear}`
      : `Year ${reportYear}`;

  const reportFilterDescription = [
    `Period: ${reportPeriodLabel}`,
    `Service: ${reportService}`,
    `Branch: ${reportBranch}`,
    `Service Mode: ${reportMode}`,
  ].join(" | ");

  const exportExcel = () => {
    if (exporting) return;

    try {
      setExporting(true);

      const summaryRows = [
        { Field: "Report", Value: "iFLOW Systems Service Booking Report" },
        { Field: "Period", Value: reportPeriodLabel },
        { Field: "Service", Value: reportService },
        { Field: "Branch", Value: reportBranch },
        { Field: "Service Mode", Value: reportMode },
        { Field: "Total Bookings", Value: reportBookings.length },
        {},
        { Field: "Service-wise Summary", Value: "Booking Count" },
        ...serviceSummary.map((item) => ({
          Field: item.service,
          Value: item.count,
        })),
      ];

      const detailRows = reportBookings.map((booking) => ({
        "Booking Reference": booking.reference,
        Customer: booking.name,
        Phone: booking.phone,
        Service: booking.service,
        Branch: booking.location,
        "Service Mode": booking.serviceMode,
        "Submitted Date": formatDate(booking.createdAt),
        Status: booking.status,
      }));

      const workbook = XLSX.utils.book_new();

      const summarySheet = XLSX.utils.json_to_sheet(summaryRows);
      summarySheet["!cols"] = [{ wch: 28 }, { wch: 35 }];

      const detailsSheet = XLSX.utils.json_to_sheet(detailRows);
      detailsSheet["!cols"] = [
        { wch: 20 },
        { wch: 24 },
        { wch: 18 },
        { wch: 28 },
        { wch: 18 },
        { wch: 22 },
        { wch: 18 },
        { wch: 16 },
      ];

      XLSX.utils.book_append_sheet(workbook, summarySheet, "Summary");
      XLSX.utils.book_append_sheet(workbook, detailsSheet, "Bookings");

      const fileName = `iFLOW-Service-Report-${reportPeriodLabel
        .replace(/\s+/g, "-")
        .replace(/[^a-zA-Z0-9-]/g, "")}.xlsx`;

      XLSX.writeFile(workbook, fileName);
      showNotice("Excel report downloaded successfully.");
    } catch (error) {
      console.error("Excel export error:", error);
      showNotice("Unable to export Excel report.");
    } finally {
      setExporting(false);
    }
  };

  const exportPDF = () => {
    if (exporting) return;

    try {
      setExporting(true);

      const doc = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: "a4",
      });

      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      const left = 12;
      const right = pageWidth - 12;
      let y = 15;

      const addPageIfNeeded = (requiredHeight: number) => {
        if (y + requiredHeight > pageHeight - 14) {
          doc.addPage();
          y = 15;
          return true;
        }
        return false;
      };

      doc.setFont("helvetica", "bold");
      doc.setFontSize(18);
      doc.text("iFLOW Systems", left, y);
      y += 8;

      doc.setFontSize(13);
      doc.text("Service Booking Report", left, y);
      y += 7;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.text(`Report Period: ${reportPeriodLabel}`, left, y);
      y += 5;
      doc.text(`Service: ${reportService}`, left, y);
      y += 5;
      doc.text(`Branch: ${reportBranch}`, left, y);
      y += 5;
      doc.text(`Service Mode: ${reportMode}`, left, y);
      y += 5;
      doc.text(`Total Bookings: ${reportBookings.length}`, left, y);
      y += 5;
      doc.text(
        `Generated: ${new Date().toLocaleString("en-IN", {
          timeZone: "Asia/Kolkata",
        })}`,
        left,
        y
      );
      y += 10;

      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.text("Service-wise Summary", left, y);
      y += 7;

      doc.setFontSize(8);
      doc.text("Service", left, y);
      doc.text("Bookings", right - 25, y);
      y += 3;
      doc.line(left, y, right, y);
      y += 5;

      doc.setFont("helvetica", "normal");

      if (serviceSummary.length === 0) {
        doc.text("No bookings found for the selected filters.", left, y);
        y += 7;
      } else {
        serviceSummary.forEach((item) => {
          addPageIfNeeded(7);
          doc.text(
            doc.splitTextToSize(item.service, 220)[0] || "",
            left,
            y
          );
          doc.text(String(item.count), right - 25, y);
          y += 6;
        });
      }

      y += 5;
      addPageIfNeeded(18);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.text("Booking Details", left, y);
      y += 7;

      const columns = [
        { title: "Reference", x: 12 },
        { title: "Customer", x: 43 },
        { title: "Phone", x: 78 },
        { title: "Service", x: 108 },
        { title: "Branch", x: 158 },
        { title: "Mode", x: 184 },
        { title: "Submitted", x: 220 },
        { title: "Status", x: 258 },
      ];

      const drawTableHeader = () => {
        doc.setFont("helvetica", "bold");
        doc.setFontSize(7);
        columns.forEach((column) => {
          doc.text(column.title, column.x, y);
        });
        y += 3;
        doc.line(left, y, right, y);
        y += 5;
        doc.setFont("helvetica", "normal");
      };

      drawTableHeader();

      if (reportBookings.length === 0) {
        doc.setFontSize(8);
        doc.text("No booking records found.", left, y);
      } else {
        reportBookings.forEach((booking) => {
          const rowHeight = 7;

          if (y + rowHeight > pageHeight - 14) {
            doc.addPage();
            y = 15;
            drawTableHeader();
          }

          doc.setFontSize(6.5);

          const values = [
            booking.reference,
            booking.name,
            booking.phone,
            booking.service,
            booking.location,
            booking.serviceMode,
            formatDate(booking.createdAt),
            booking.status,
          ];

          values.forEach((value, index) => {
            const maxWidth =
              index === 3 ? 47 : index === 1 ? 33 : 28;
            const text = doc.splitTextToSize(
              String(value || "—"),
              maxWidth
            );
            doc.text(text[0] || "—", columns[index].x, y);
          });

          y += rowHeight;
          doc.setDrawColor(225, 232, 220);
          doc.line(left, y - 3, right, y - 3);
        });
      }

      const fileName = `iFLOW-Service-Report-${reportPeriodLabel
        .replace(/\s+/g, "-")
        .replace(/[^a-zA-Z0-9-]/g, "")}.pdf`;

      doc.save(fileName);
      showNotice("PDF report downloaded successfully.");
    } catch (error) {
      console.error("PDF export error:", error);
      showNotice("Unable to export PDF report.");
    } finally {
      setExporting(false);
    }
  };

  const renderDashboard = () => (
    <>
      <SectionHeading
        title="Dashboard Overview"
        description="Welcome back! Here's what's happening at iFLOW Systems."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Total Bookings",
            value: bookings.length,
            icon: "▣",
            color: "bg-green-50 text-[#619B19]",
            note: `${pendingBookings} pending`,
          },
          {
            label: "Customer Reviews",
            value: reviews.length,
            icon: "☆",
            color: "bg-amber-50 text-amber-600",
            note: `${pendingReviews} awaiting review`,
          },
          {
            label: "New Enquiries",
            value: newEnquiries,
            icon: "✉",
            color: "bg-orange-50 text-orange-600",
            note: "Needs attention",
          },
          {
            label: "Total Customers",
            value: customers.length,
            icon: "♙",
            color: "bg-purple-50 text-purple-600",
            note: "Based on booking records",
          },
        ].map((card) => (
          <div
            key={card.label}
            className="rounded-2xl border border-[#E7ECE3] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-[#788174]">
                {card.label}
              </span>
              <span
                className={`flex h-11 w-11 items-center justify-center rounded-xl text-xl ${card.color}`}
              >
                {card.icon}
              </span>
            </div>
            <p className="mt-5 text-3xl font-extrabold text-[#26382B]">
              {card.value}
            </p>
            <p className="mt-1 text-xs text-[#899184]">{card.note}</p>
          </div>
        ))}
      </div>

      <div className="mt-7 grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <div className="rounded-2xl border border-[#E7ECE3] bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-[#26382B]">Recent Bookings</h3>
              <p className="mt-1 text-xs text-[#899184]">
                Latest customer service requests
              </p>
            </div>
            <button
              onClick={() => changeSection("Bookings")}
              className="text-sm font-bold text-[#619B19] hover:text-[#416C0F]"
            >
              View all →
            </button>
          </div>

          <div className="space-y-4">
            {bookings.slice(0, 4).map((booking) => (
              <div
                key={booking.id}
                className="flex flex-col justify-between gap-3 border-b border-[#F0F2ED] pb-4 last:border-0 last:pb-0 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="text-sm font-bold text-[#344130]">
                    {booking.name}
                  </p>
                  <p className="mt-1 text-xs text-[#899184]">
                    {booking.service} · {booking.reference}
                  </p>
                </div>
                <StatusBadge status={booking.status} />
              </div>
            ))}

            {bookings.length === 0 && (
              <p className="text-sm text-[#899184]">
                No bookings have been received yet.
              </p>
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-[#E7ECE3] bg-white p-5 shadow-sm sm:p-6">
          <h3 className="font-bold text-[#26382B]">Quick Overview</h3>
          <p className="mt-1 text-xs text-[#899184]">
            Items that need your attention
          </p>

          <div className="mt-6 space-y-4">
            {[
              {
                label: "Pending bookings",
                count: pendingBookings,
                section: "Bookings" as Section,
              },
              {
                label: "Pending reviews",
                count: pendingReviews,
                section: "Reviews" as Section,
              },
              {
                label: "New enquiries",
                count: newEnquiries,
                section: "Enquiries" as Section,
              },
              {
                label: "New data recovery requests",
                count: newDataRecoveryRequests,
                section: "Data Recovery Requests" as Section,
              },
            ].map((item) => (
              <button
                key={item.label}
                onClick={() => changeSection(item.section)}
                className="flex w-full items-center justify-between rounded-xl bg-[#F5F8F2] p-4 text-left transition hover:bg-[#EAF3E3]"
              >
                <span className="text-sm font-medium text-[#4A5745]">
                  {item.label}
                </span>
                <span className="flex h-8 min-w-8 items-center justify-center rounded-full bg-white px-2 text-sm font-bold text-[#619B19]">
                  {item.count}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-7 rounded-2xl border border-[#DDEBD3] bg-gradient-to-r from-[#EDF6E7] to-[#F8FAF5] p-6">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#619B19]">
          iFLOW Systems
        </p>
        <h3 className="mt-2 text-xl font-extrabold text-[#26382B]">
          Your business, all in one place.
        </h3>
        <p className="mt-2 max-w-xl text-sm leading-6 text-[#71806B]">
          Manage service bookings, customer feedback, enquiries, data recovery
          requests and website services from your admin dashboard.
        </p>
      </div>
    </>
  );

  const renderBookings = () => (
    <>
      <SectionHeading
        title="Bookings Management"
        description="View and manage customer laptop service bookings."
      />

      <div className="mb-5 grid gap-3 sm:grid-cols-3">
        {[
          ["All Bookings", bookings.length],
          ["Pending", pendingBookings],
          [
            "Completed",
            bookings.filter((item) => item.status === "Completed").length,
          ],
        ].map(([label, value]) => (
          <div
            key={label}
            className="rounded-xl border border-[#E7ECE3] bg-white p-4"
          >
            <p className="text-xs text-[#899184]">{label}</p>
            <p className="mt-1 text-2xl font-extrabold text-[#26382B]">
              {value}
            </p>
          </div>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#E7ECE3] bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1250px] text-left text-sm">
            <thead className="bg-[#F5F8F2] text-xs uppercase tracking-wider text-[#788174]">
              <tr>
                <th className="px-5 py-4">Booking ID</th>
                <th className="px-5 py-4">Customer</th>
                <th className="px-5 py-4">Phone Number</th>
                <th className="px-5 py-4">Service</th>
                <th className="px-5 py-4">Branch</th>
                <th className="px-5 py-4">Service Mode</th>
                <th className="px-5 py-4">Date</th>
                <th className="px-5 py-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredBookings.map((booking) => {
                const cleanPhone = booking.phone.replace(/\D/g, "");
                const whatsappNumber =
                  cleanPhone.length === 10
                    ? `91${cleanPhone}`
                    : cleanPhone;

                return (
                  <tr
                    key={booking.id}
                    className="border-t border-[#F0F2ED] hover:bg-[#FBFCFA]"
                  >
                    <td className="px-5 py-4 font-bold text-[#619B19]">
                      {booking.reference}
                    </td>

                    <td className="px-5 py-4 font-semibold text-[#344130]">
                      {booking.name}
                    </td>

                    <td className="px-5 py-4">
                      {booking.phone ? (
                        <div className="flex flex-col gap-1">
                          <a
                            href={`tel:${booking.phone.replace(/[^\d+]/g, "")}`}
                            className="font-semibold text-[#619B19] hover:underline"
                          >
                            {booking.phone}
                          </a>

                          <a
                            href={`https://wa.me/${whatsappNumber}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs font-medium text-[#899184] hover:text-[#619B19]"
                          >
                            WhatsApp customer
                          </a>
                        </div>
                      ) : (
                        <span className="text-[#899184]">
                          Not provided
                        </span>
                      )}
                    </td>

                    <td className="px-5 py-4 text-[#687363]">
                      {booking.service}
                    </td>

                    <td className="px-5 py-4 text-[#687363]">
                      {booking.location}
                    </td>

                    <td className="px-5 py-4 text-[#687363]">
                      {booking.serviceMode}
                    </td>

                    <td className="px-5 py-4 text-[#687363]">
                      {booking.date}
                    </td>

                    <td className="px-5 py-4">
                      <select
                        value={booking.status}
                        disabled={saving}
                        onChange={(e) =>
                          updateBookingStatus(
                            booking.id,
                            e.target.value as Booking["status"]
                          )
                        }
                        className="rounded-lg border border-[#E1E8DC] bg-white px-2 py-2 text-xs font-semibold text-[#4A5745] outline-none focus:border-[#80C41C] disabled:opacity-50"
                      >
                        <option>Pending</option>
                        <option>Confirmed</option>
                        <option>Completed</option>
                        <option>Cancelled</option>
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {filteredBookings.length === 0 && (
            <p className="p-8 text-center text-sm text-[#899184]">
              No bookings found.
            </p>
          )}
        </div>
      </div>
    </>
  );

  const renderServiceReports = () => (
    <>
      <SectionHeading
        title="Service Reports"
        description="View monthly and yearly service booking performance and download reports."
      />

      <div className="rounded-2xl border border-[#E7ECE3] bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-4">
          <div>
            <label className="mb-2 block text-xs font-bold text-[#687363]">
              Report Type
            </label>
            <div className="flex flex-wrap gap-2">
              {(["Monthly", "Yearly"] as ReportPeriod[]).map((period) => (
                <button
                  key={period}
                  onClick={() => setReportPeriod(period)}
                  className={`rounded-xl px-5 py-3 text-sm font-bold transition ${
                    reportPeriod === period
                      ? "bg-[#80C41C] text-white"
                      : "border border-[#E1E8DC] bg-white text-[#687363] hover:bg-[#F5F8F2]"
                  }`}
                >
                  {period} Report
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {reportPeriod === "Monthly" && (
              <div>
                <label className="mb-2 block text-xs font-semibold text-[#687363]">
                  Month
                </label>
                <select
                  value={reportMonth}
                  onChange={(e) => setReportMonth(e.target.value)}
                  className="w-full rounded-xl border border-[#E1E8DC] bg-white px-4 py-3 text-sm outline-none focus:border-[#80C41C]"
                >
                  {MONTHS.map((month, index) => (
                    <option key={month} value={String(index + 1)}>
                      {month}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label className="mb-2 block text-xs font-semibold text-[#687363]">
                Year
              </label>
              <select
                value={reportYear}
                onChange={(e) => setReportYear(e.target.value)}
                className="w-full rounded-xl border border-[#E1E8DC] bg-white px-4 py-3 text-sm outline-none focus:border-[#80C41C]"
              >
                {reportYears.map((year) => (
                  <option key={year} value={String(year)}>
                    {year}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold text-[#687363]">
                Service
              </label>
              <select
                value={reportService}
                onChange={(e) => setReportService(e.target.value)}
                className="w-full rounded-xl border border-[#E1E8DC] bg-white px-4 py-3 text-sm outline-none focus:border-[#80C41C]"
              >
                <option>All services</option>
                {reportServices.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold text-[#687363]">
                Branch
              </label>
              <select
                value={reportBranch}
                onChange={(e) => setReportBranch(e.target.value)}
                className="w-full rounded-xl border border-[#E1E8DC] bg-white px-4 py-3 text-sm outline-none focus:border-[#80C41C]"
              >
                <option>All branches</option>
                {reportBranches.map((branch) => (
                  <option key={branch} value={branch}>
                    {branch}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold text-[#687363]">
                Service Mode
              </label>
              <select
                value={reportMode}
                onChange={(e) => setReportMode(e.target.value)}
                className="w-full rounded-xl border border-[#E1E8DC] bg-white px-4 py-3 text-sm outline-none focus:border-[#80C41C]"
              >
                <option>All modes</option>
                {reportModes.map((mode) => (
                  <option key={mode} value={mode}>
                    {mode}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-[#F0F2ED] pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-5 text-[#899184]">
              Reports are calculated using the booking submission date, not
              the customer&apos;s preferred service date.
            </p>

            <button
              onClick={() => {
                setReportPeriod("Monthly");
                setReportMonth(String(now.getMonth() + 1));
                setReportYear(String(now.getFullYear()));
                setReportService("All services");
                setReportBranch("All branches");
                setReportMode("All modes");
              }}
              className="rounded-xl border border-[#E1E8DC] px-4 py-2.5 text-xs font-bold text-[#687363] hover:bg-[#F5F8F2]"
            >
              Reset Filters
            </button>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <div className="rounded-2xl border border-[#DDEBD3] bg-gradient-to-r from-[#EDF6E7] to-white p-5 shadow-sm">
          <p className="text-sm font-medium text-[#71806B]">
            Total Bookings
          </p>
          <p className="mt-3 text-3xl font-extrabold text-[#26382B]">
            {reportBookings.length}
          </p>
          <p className="mt-1 text-xs text-[#899184]">
            {reportPeriodLabel}
          </p>
        </div>

        <div className="rounded-2xl border border-[#E7ECE3] bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-[#71806B]">
            Services Booked
          </p>
          <p className="mt-3 text-3xl font-extrabold text-[#26382B]">
            {serviceSummary.length}
          </p>
          <p className="mt-1 text-xs text-[#899184]">
            Different service types
          </p>
        </div>

        <div className="rounded-2xl border border-[#E7ECE3] bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-[#71806B]">
            Most Booked Service
          </p>
          <p className="mt-3 break-words text-xl font-extrabold text-[#26382B]">
            {serviceSummary[0]?.service || "—"}
          </p>
          <p className="mt-1 text-xs text-[#899184]">
            {serviceSummary[0]
              ? `${serviceSummary[0].count} booking(s)`
              : "No bookings in this period"}
          </p>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-[#E7ECE3] bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-bold text-[#26382B]">
              Service-wise Booking Summary
            </h3>
            <p className="mt-1 text-xs text-[#899184]">
              {reportFilterDescription}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={exportExcel}
              disabled={exporting}
              className="rounded-xl bg-[#217346] px-4 py-3 text-xs font-bold text-white transition hover:bg-[#185C37] disabled:opacity-50"
            >
              {exporting ? "Preparing..." : "↓ Download Excel"}
            </button>
            <button
              onClick={exportPDF}
              disabled={exporting}
              className="rounded-xl bg-[#C83E3E] px-4 py-3 text-xs font-bold text-white transition hover:bg-[#A92E2E] disabled:opacity-50"
            >
              {exporting ? "Preparing..." : "↓ Download PDF"}
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[450px] text-left text-sm">
            <thead className="bg-[#F5F8F2] text-xs uppercase tracking-wider text-[#788174]">
              <tr>
                <th className="rounded-l-lg px-5 py-4">Service Name</th>
                <th className="px-5 py-4">Number of Bookings</th>
                <th className="rounded-r-lg px-5 py-4">Share</th>
              </tr>
            </thead>
            <tbody>
              {serviceSummary.map((item) => (
                <tr
                  key={item.service}
                  className="border-b border-[#F0F2ED] last:border-0"
                >
                  <td className="px-5 py-4 font-semibold text-[#344130]">
                    {item.service}
                  </td>
                  <td className="px-5 py-4 font-bold text-[#619B19]">
                    {item.count}
                  </td>
                  <td className="px-5 py-4 text-[#687363]">
                    {reportBookings.length
                      ? `${((item.count / reportBookings.length) * 100).toFixed(1)}%`
                      : "0%"}
                  </td>
                </tr>
              ))}

              {serviceSummary.length === 0 && (
                <tr>
                  <td
                    colSpan={3}
                    className="px-5 py-10 text-center text-sm text-[#899184]"
                  >
                    No bookings found for the selected filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-[#E7ECE3] bg-white shadow-sm">
        <div className="border-b border-[#F0F2ED] p-5 sm:p-6">
          <h3 className="font-bold text-[#26382B]">
            Booking Details
          </h3>
          <p className="mt-1 text-xs text-[#899184]">
            {reportBookings.length} matching booking(s) for {reportPeriodLabel}
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left text-sm">
            <thead className="bg-[#F5F8F2] text-xs uppercase tracking-wider text-[#788174]">
              <tr>
                <th className="px-5 py-4">Booking ID</th>
                <th className="px-5 py-4">Customer</th>
                <th className="px-5 py-4">Phone</th>
                <th className="px-5 py-4">Service</th>
                <th className="px-5 py-4">Branch</th>
                <th className="px-5 py-4">Service Mode</th>
                <th className="px-5 py-4">Submitted Date</th>
                <th className="px-5 py-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {reportBookings.map((booking) => (
                <tr
                  key={booking.id}
                  className="border-t border-[#F0F2ED] hover:bg-[#FBFCFA]"
                >
                  <td className="px-5 py-4 font-bold text-[#619B19]">
                    {booking.reference}
                  </td>
                  <td className="px-5 py-4 font-semibold text-[#344130]">
                    {booking.name}
                  </td>
                  <td className="px-5 py-4 text-[#687363]">
                    {booking.phone}
                  </td>
                  <td className="px-5 py-4 text-[#687363]">
                    {booking.service}
                  </td>
                  <td className="px-5 py-4 text-[#687363]">
                    {booking.location}
                  </td>
                  <td className="px-5 py-4 text-[#687363]">
                    {booking.serviceMode}
                  </td>
                  <td className="px-5 py-4 text-[#687363]">
                    {formatDate(booking.createdAt)}
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge status={booking.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {reportBookings.length === 0 && (
            <p className="p-8 text-center text-sm text-[#899184]">
              No booking records match the selected report filters.
            </p>
          )}
        </div>
      </div>
    </>
  );

  const renderReviews = () => (
    <>
      <SectionHeading
        title="Customer Reviews"
        description="Review and manage feedback submitted by customers."
      />

      <div className="mb-5 rounded-xl border border-[#E7ECE3] bg-white p-5">
        <p className="text-sm text-[#899184]">Reviews awaiting approval</p>
        <p className="mt-1 text-3xl font-extrabold text-[#26382B]">
          {pendingReviews}
        </p>
      </div>

      <div className="space-y-4">
        {filteredReviews.map((review) => (
          <div
            key={review.id}
            className="rounded-2xl border border-[#E7ECE3] bg-white p-5 shadow-sm"
          >
            <div className="flex flex-col justify-between gap-3 sm:flex-row">
              <div>
                <h3 className="font-bold text-[#344130]">{review.name}</h3>
                <p className="mt-1 tracking-wider text-amber-500">
                  {"★".repeat(review.rating)}
                  <span className="text-gray-200">
                    {"★".repeat(5 - review.rating)}
                  </span>
                </p>
              </div>
              <StatusBadge status={review.status} />
            </div>

            <p className="mt-4 text-sm leading-6 text-[#687363]">
              {review.message}
            </p>

            <div className="mt-5 flex flex-wrap gap-2 border-t border-[#F0F2ED] pt-4">
              <button
                onClick={() => updateReviewStatus(review.id, "Approved")}
                className="rounded-lg bg-[#80C41C] px-4 py-2 text-xs font-bold text-white hover:bg-[#6FAE20]"
              >
                Approve
              </button>
              <button
                onClick={() => updateReviewStatus(review.id, "Hidden")}
                className="rounded-lg border border-[#E1E8DC] px-4 py-2 text-xs font-bold text-[#687363] hover:bg-[#F5F8F2]"
              >
                Hide
              </button>
              <button
                onClick={() => deleteReview(review.id)}
                className="rounded-lg border border-red-100 px-4 py-2 text-xs font-bold text-red-600 hover:bg-red-50"
              >
                Delete
              </button>
            </div>
          </div>
        ))}

        {filteredReviews.length === 0 && (
          <p className="rounded-xl bg-white p-8 text-center text-sm text-[#899184]">
            No reviews found.
          </p>
        )}
      </div>
    </>
  );

  const renderEnquiries = () => (
    <>
      <SectionHeading
        title="Customer Enquiries"
        description="Keep track of messages and customer questions."
      />

      <div className="overflow-hidden rounded-2xl border border-[#E7ECE3] bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="bg-[#F5F8F2] text-xs uppercase tracking-wider text-[#788174]">
              <tr>
                <th className="px-5 py-4">Customer</th>
                <th className="px-5 py-4">Email</th>
                <th className="px-5 py-4">Phone</th>
                <th className="px-5 py-4">Message</th>
                <th className="px-5 py-4">Date</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredEnquiries.map((item) => (
                <tr
                  key={item.id}
                  className="border-t border-[#F0F2ED] hover:bg-[#FBFCFA]"
                >
                  <td className="px-5 py-4 font-semibold text-[#344130]">
                    {item.name}
                  </td>
                  <td className="px-5 py-4 text-[#687363]">{item.email}</td>
                  <td className="px-5 py-4 text-[#687363]">{item.phone}</td>
                  <td className="max-w-[260px] px-5 py-4 text-[#687363]">
                    {item.subject}
                  </td>
                  <td className="px-5 py-4 text-[#687363]">{item.date}</td>
                  <td className="px-5 py-4">
                    <StatusBadge status={item.status} />
                  </td>
                  <td className="px-5 py-4">
                    {item.status !== "Replied" &&
                    item.status !== "Closed" ? (
                      <button
                        onClick={() =>
                          updateEnquiryStatus(item.id, "Replied")
                        }
                        className="font-bold text-[#619B19] hover:underline"
                      >
                        Mark replied
                      </button>
                    ) : (
                      <span className="text-xs text-[#899184]">
                        Updated
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredEnquiries.length === 0 && (
            <p className="p-8 text-center text-sm text-[#899184]">
              No enquiries found.
            </p>
          )}
        </div>
      </div>
    </>
  );

  const renderDataRecoveryRequests = () => (
    <>
      <SectionHeading
        title="Data Recovery Requests"
        description="View customer data recovery enquiries and manage their progress."
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Total Requests",
            value: dataRecoveryRequests.length,
          },
          {
            label: "New Requests",
            value: newDataRecoveryRequests,
          },
          {
            label: "Under Review",
            value: dataRecoveryRequests.filter(
              (item) => item.status === "Under Review"
            ).length,
          },
          {
            label: "In Progress",
            value: dataRecoveryRequests.filter(
              (item) => item.status === "In Progress"
            ).length,
          },
        ].map((card) => (
          <div
            key={card.label}
            className="rounded-2xl border border-[#E7ECE3] bg-white p-5 shadow-sm"
          >
            <p className="text-sm text-[#899184]">{card.label}</p>
            <p className="mt-2 text-3xl font-extrabold text-[#26382B]">
              {card.value}
            </p>
          </div>
        ))}
      </div>

      <div className="space-y-5">
        {filteredDataRecoveryRequests.map((request) => (
          <div
            key={request.id}
            className="rounded-2xl border border-[#E7ECE3] bg-white p-5 shadow-sm sm:p-6"
          >
            <div className="flex flex-col justify-between gap-3 border-b border-[#F0F2ED] pb-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-bold text-[#619B19]">
                  {request.id}
                </p>
                <h3 className="mt-1 text-lg font-extrabold text-[#26382B]">
                  {request.name}
                </h3>
                <p className="mt-1 text-xs text-[#899184]">
                  Submitted: {request.date}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-[#EDF6E7] px-3 py-1 text-xs font-bold text-[#568C15]">
                  {request.branch} Branch
                </span>
                <StatusBadge status={request.status} />
              </div>
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <p className="text-xs font-semibold text-[#899184]">
                  Phone Number
                </p>
                <a
                  href={`tel:${request.phone.replace(/\s/g, "")}`}
                  className="mt-1 block text-sm font-semibold text-[#619B19] hover:underline"
                >
                  {request.phone}
                </a>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#899184]">
                  Email Address
                </p>
                {request.email !== "—" ? (
                  <a
                    href={`mailto:${request.email}`}
                    className="mt-1 block break-all text-sm font-semibold text-[#344130] hover:text-[#619B19]"
                  >
                    {request.email}
                  </a>
                ) : (
                  <p className="mt-1 text-sm text-[#899184]">Not provided</p>
                )}
              </div>

              <div>
                <p className="text-xs font-semibold text-[#899184]">
                  Storage Device
                </p>
                <p className="mt-1 text-sm font-semibold text-[#344130]">
                  {request.device}
                </p>
              </div>

              <div className="sm:col-span-2 lg:col-span-3">
                <p className="text-xs font-semibold text-[#899184]">
                  Reported Issue
                </p>
                <p className="mt-1 text-sm font-semibold text-[#344130]">
                  {request.issue}
                </p>
              </div>

              <div className="sm:col-span-2 lg:col-span-3">
                <p className="text-xs font-semibold text-[#899184]">
                  Customer Message
                </p>
                <p className="mt-2 rounded-xl bg-[#F5F8F2] p-4 text-sm leading-6 text-[#687363]">
                  {request.message || "No additional message provided."}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-3 border-t border-[#F0F2ED] pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs font-semibold text-[#899184]">
                Update Request Status
              </p>

              <select
                value={request.status}
                onChange={(e) =>
                  updateDataRecoveryStatus(
                    request.id,
                    e.target.value as DataRecoveryRequest["status"]
                  )
                }
                className="rounded-xl border border-[#E1E8DC] bg-white px-4 py-3 text-sm font-semibold text-[#4A5745] outline-none focus:border-[#80C41C]"
              >
                <option value="New">New</option>
                <option value="Under Review">Under Review</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>
        ))}

        {filteredDataRecoveryRequests.length === 0 && (
          <div className="rounded-2xl border border-[#E7ECE3] bg-white p-10 text-center">
            <p className="text-lg font-bold text-[#344130]">
              No Data Recovery Requests Found
            </p>
            <p className="mt-2 text-sm text-[#899184]">
              Customer requests will appear here when submitted through
              your website.
            </p>
          </div>
        )}
      </div>
    </>
  );

  const renderServices = () => (
    <>
      <SectionHeading
        title="Services Management"
        description="Manage the services displayed on your website."
        action={
          <button
            onClick={() =>
              showNotice(
                "Adding new services will be enabled in the next stage."
              )
            }
            className="rounded-xl bg-[#80C41C] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#6FAE20]"
          >
            + Add Service
          </button>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filteredServices.map((service) => (
          <div
            key={service.id}
            className="rounded-2xl border border-[#E7ECE3] bg-white p-5 shadow-sm"
          >
            <div className="flex items-start justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EDF6E7] text-xl text-[#619B19]">
                ⚙
              </span>
              <StatusBadge status={service.active ? "Approved" : "Hidden"} />
            </div>
            <h3 className="mt-5 font-bold text-[#344130]">{service.name}</h3>
            <p className="mt-1 text-xs text-[#899184]">
              {service.category}
            </p>
            <button
              onClick={() => toggleService(service.id)}
              className={`mt-5 w-full rounded-xl px-4 py-3 text-sm font-bold transition ${
                service.active
                  ? "border border-[#E1E8DC] text-[#687363] hover:bg-[#F5F8F2]"
                  : "bg-[#80C41C] text-white hover:bg-[#6FAE20]"
              }`}
            >
              {service.active ? "Disable Service" : "Enable Service"}
            </button>
          </div>
        ))}

        {filteredServices.length === 0 && (
          <p className="col-span-full rounded-xl bg-white p-8 text-center text-sm text-[#899184]">
            No services found in the database.
          </p>
        )}
      </div>
    </>
  );

  const renderCustomers = () => (
    <>
      <SectionHeading
        title="Customers"
        description="View customer details and their booking activity."
      />

      <div className="overflow-hidden rounded-2xl border border-[#E7ECE3] bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left text-sm">
            <thead className="bg-[#F5F8F2] text-xs uppercase tracking-wider text-[#788174]">
              <tr>
                <th className="px-5 py-4">Customer ID</th>
                <th className="px-5 py-4">Customer Name</th>
                <th className="px-5 py-4">Phone Number</th>
                <th className="px-5 py-4">Bookings</th>
              </tr>
            </thead>
            <tbody>
              {filteredCustomers.map((customer) => (
                <tr
                  key={customer.id}
                  className="border-t border-[#F0F2ED] hover:bg-[#FBFCFA]"
                >
                  <td className="px-5 py-4 font-bold text-[#619B19]">
                    {customer.id}
                  </td>
                  <td className="px-5 py-4 font-semibold text-[#344130]">
                    {customer.name}
                  </td>
                  <td className="px-5 py-4 text-[#687363]">
                    {customer.phone}
                  </td>
                  <td className="px-5 py-4">
                    <span className="rounded-full bg-[#EDF6E7] px-3 py-1 text-xs font-bold text-[#619B19]">
                      {customer.bookings}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredCustomers.length === 0 && (
            <p className="p-8 text-center text-sm text-[#899184]">
              No customers found.
            </p>
          )}
        </div>
      </div>
    </>
  );

  const renderSettings = () => (
    <>
      <SectionHeading
        title="Settings"
        description="Admin dashboard information and preferences."
      />

      <div className="max-w-3xl space-y-5">
        <div className="rounded-2xl border border-[#E7ECE3] bg-white p-6 shadow-sm">
          <h3 className="font-bold text-[#344130]">Business Information</h3>
          <p className="mt-1 text-xs text-[#899184]">
            Basic information for the admin dashboard.
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-xs font-semibold text-[#687363]">
                Business Name
              </label>
              <input
                value={businessName}
                onChange={(event) => setBusinessName(event.target.value)}
                className="w-full rounded-xl border border-[#E1E8DC] px-4 py-3 text-sm outline-none focus:border-[#80C41C]"
              />
            </div>
            <div>
              <label className="mb-2 block text-xs font-semibold text-[#687363]">
                Contact Number
              </label>
              <input
                value={businessContact}
                onChange={(event) => setBusinessContact(event.target.value)}
                className="w-full rounded-xl border border-[#E1E8DC] px-4 py-3 text-sm outline-none focus:border-[#80C41C]"
              />
            </div>
          </div>
          <button
            onClick={saveBusinessSettings}
            disabled={settingsSaving}
            className="mt-5 rounded-xl bg-[#80C41C] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#6FAE20] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {settingsSaving ? "Saving..." : "Save Changes"}
          </button>
        </div>

        <div className="rounded-2xl border border-[#E7ECE3] bg-white p-6 shadow-sm">
          <h3 className="font-bold text-[#344130]">System Information</h3>
          <div className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between gap-3">
              <span className="text-[#899184]">Dashboard</span>
              <span className="font-semibold text-[#344130]">
                iFLOW Admin
              </span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-[#899184]">Version</span>
              <span className="font-semibold text-[#344130]">1.0.0</span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-[#899184]">Database</span>
              <span
                className={`font-semibold ${
                  databaseConnected ? "text-green-600" : "text-red-600"
                }`}
              >
                {databaseConnected ? "Connected" : "Not connected"}
              </span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-[#899184]">Authentication</span>
              <span className="font-semibold text-green-600">
                Supabase Auth
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );

  const renderContent = () => {
    if (loading) {
      return (
        <div className="rounded-2xl border border-[#E7ECE3] bg-white p-12 text-center">
          <p className="font-semibold text-[#344130]">
            Loading your database records...
          </p>
          <p className="mt-2 text-sm text-[#899184]">
            Please wait while we connect to Supabase.
          </p>
        </div>
      );
    }

    switch (activeSection) {
      case "Dashboard":
        return renderDashboard();
      case "Bookings":
        return renderBookings();
      case "Service Reports":
        return renderServiceReports();
      case "Reviews":
        return renderReviews();
      case "Enquiries":
        return renderEnquiries();
      case "Data Recovery Requests":
        return renderDataRecoveryRequests();
      case "Services":
        return renderServices();
      case "Customers":
        return renderCustomers();
      case "Settings":
        return renderSettings();
      default:
        return renderDashboard();
    }
  };

  const needsSearch = [
    "Bookings",
    "Reviews",
    "Enquiries",
    "Data Recovery Requests",
    "Services",
    "Customers",
  ].includes(activeSection);

  return (
    <div className="min-h-screen bg-[#F5F7F2] text-[#26382B]">
      {mobileMenu && (
        <button
          aria-label="Close navigation"
          onClick={() => setMobileMenu(false)}
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[265px] flex-col border-r border-[#344B38] bg-[#26382B] transition-transform duration-300 lg:translate-x-0 ${
          mobileMenu ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-[82px] shrink-0 items-center border-b border-[#405543] px-5">
          <div className="relative h-[58px] w-full max-w-[220px] shrink-0 overflow-hidden rounded-lg bg-[#26382B] px-2 py-1">
            <Image
              src="/logo.png"
              alt="iFLOW Systems"
              fill
              sizes="220px"
              className="object-contain"
              priority
            />
          </div>
        </div>

        <div className="px-5 pb-3 pt-7">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#B8C8B3]">
            Workspace
          </p>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3">
          {navigation.map((item) => {
            const active = activeSection === item.name;

            return (
              <button
                key={item.name}
                onClick={() => changeSection(item.name)}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition ${
                  active
                    ? "bg-[#EDF6E7] text-[#568C15]"
                    : "text-[#E0E8DD] hover:bg-[#344B38] hover:text-white"
                }`}
              >
                <span className="flex h-6 w-6 items-center justify-center text-lg">
                  {item.icon}
                </span>
                {item.name}

                {item.name === "Bookings" && pendingBookings > 0 && (
                  <span className="ml-auto rounded-full bg-[#80C41C] px-2 py-0.5 text-[10px] font-bold text-white">
                    {pendingBookings}
                  </span>
                )}

                {item.name === "Enquiries" && newEnquiries > 0 && (
                  <span className="ml-auto rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-700">
                    {newEnquiries}
                  </span>
                )}

                {item.name === "Data Recovery Requests" &&
                  newDataRecoveryRequests > 0 && (
                    <span className="ml-auto rounded-full bg-[#80C41C] px-2 py-0.5 text-[10px] font-bold text-white">
                      {newDataRecoveryRequests}
                    </span>
                  )}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-[#405543] p-4">
          <div className="rounded-xl border border-[#405543] bg-[#344B38] p-4">
            <p className="text-xs font-bold text-white">
              iFLOW Admin
            </p>
            <p className="mt-1 text-[11px] leading-5 text-[#D0DACE]">
              Your website records are loaded from the Supabase database.
            </p>
          </div>

          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="mt-3 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-[#E0E8DD] transition hover:bg-red-500/15 hover:text-red-300 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span className="text-lg">↪</span>
            {loggingOut ? "Logging out..." : "Logout"}
          </button>
        </div>
      </aside>

      <div className="min-h-screen lg:pl-[265px]">
        <header className="sticky top-0 z-30 flex h-[82px] items-center justify-between border-b border-[#E6EBE1] bg-white/95 px-4 backdrop-blur-xl sm:px-7 lg:px-9">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenu(true)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6EBE1] text-xl text-[#344130] lg:hidden"
              aria-label="Open navigation"
            >
              ☰
            </button>
            <div>
              <p className="text-xs text-[#899184]">
                Workspace / Admin
              </p>
              <h2 className="mt-1 text-base font-extrabold text-[#26382B] sm:text-lg">
                {activeSection}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <div className="hidden text-right sm:block">
              <p
                className="max-w-[200px] truncate text-sm font-bold text-[#344130]"
                title={adminEmail || "Administrator"}
              >
                {adminEmail || "Administrator"}
              </p>
              <p className="text-[11px] text-[#899184]">
                iFLOW Systems
              </p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EAF3E3] font-extrabold text-[#619B19]">
              {adminEmail ? adminEmail.charAt(0).toUpperCase() : "A"}
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1600px] px-4 py-7 sm:px-7 sm:py-9 lg:px-9">
          {needsSearch && !loading && (
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-[#899184]">
                Search and manage your {activeSection.toLowerCase()}.
              </p>
              <div className="relative w-full sm:max-w-[320px]">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#899184]">
                  ⌕
                </span>
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={`Search ${activeSection.toLowerCase()}...`}
                  className="w-full rounded-xl border border-[#E1E8DC] bg-white py-3 pl-10 pr-4 text-sm outline-none transition placeholder:text-[#A5ADA0] focus:border-[#80C41C] focus:ring-2 focus:ring-[#80C41C]/10"
                />
              </div>
            </div>
          )}

          {renderContent()}
        </main>

        <footer className="border-t border-[#E6EBE1] bg-white px-5 py-5 text-center text-xs text-[#899184]">
          © 2026 iFLOW Systems. Admin Dashboard.
        </footer>
      </div>

      {notice && (
        <div className="fixed bottom-5 right-5 z-[70] max-w-[calc(100%-40px)] rounded-xl bg-[#26382B] px-5 py-3 text-sm font-semibold text-white shadow-xl">
          {notice}
        </div>
      )}
    </div>
  );
}
