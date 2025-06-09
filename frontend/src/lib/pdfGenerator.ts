import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { getActivityByIdAction } from "@/actions/activities";
import { listTaskAction } from "@/actions/task";
import { loadImageAsBase64 } from "@/lib/loadImageBase64";

interface Activity {
  id: number;
  title: string;
  description: string;
  type_activity?: { name: string };
  service?: { name: string };
  start_date: string;
  due_date: string;
  end_date?: string;
  launch_date?: string;
  status?: { name: string; color: string };
  mandays: number;
  weight?: { name: string; color: string };
  created_at: string;
  updated_at: string;
}

interface Task {
  id: number;
  title: string;
  description: string;
  start_date: string;
  due_date: string;
  end_date?: string;
  status?: { name: string; color: string };
  channels: { id: number; name: string }[];
  user?: { firstname: string; lastname: string };
  progress: number;
  mandays: number;
}

export async function generateActivityReport(activityId: number) {
  // Get data
  const activityResponse = await getActivityByIdAction(activityId);
  const detailTask = await listTaskAction(
    undefined,
    activityId,
    undefined,
    undefined
  );
  const activity: Activity = activityResponse.data.data;
  const tasks: Task[] = detailTask.data.data;

  // Create PDF
  const doc = new jsPDF();

  // Colors
  // const primaryColor = [41, 128, 185];
  // const secondaryColor = [52, 152, 219];
  const lightGray: [number, number, number] = [245, 245, 245];
  const darkGray: [number, number, number] = [64, 64, 64];
  const white: [number, number, number] = [255, 255, 255];
  const blackColor: [number, number, number] = [0, 0, 0];

  // Helper function to set text color
  const setTextColor = (color: number[]) => {
    doc.setTextColor(color[0], color[1], color[2]);
  };

  // ================== DJEZZY HEADER ==================
  const logoBase64 = await loadImageAsBase64("/assets/images/logo.png");
  doc.addImage(logoBase64, "PNG", 15, 10, 30, 15);

  // "Planit Djezzy" title to the right of the logo
  doc.setFontSize(18);
  setTextColor(darkGray);
  doc.setFont("helvetica", "bold");
  doc.text("Planit Djezzy", 50, 20);

  // Contact information shifted to the right
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  setTextColor([100, 100, 100]);
  doc.text("Address: 12 Rue Mohamed Khemisti, Dar El Beïda", 50, 27);
  doc.text("Phone: 0790 90 82 13", 50, 32);
  doc.text("Email: contact@djezzy.dz", 50, 37);

  // Separator
  doc.setDrawColor(200, 200, 200);
  doc.line(15, 42, 195, 42);

  let currentY = 50;

  // ================== ACTIVITY SECTION ==================
  // Centered section title
  doc.setFontSize(16);
  setTextColor(blackColor);
  doc.setFont("helvetica", "bold");
  const title = `Report on ${activity.type_activity?.name || "Activity"}: ${
    activity.title
  }`;
  const titleWidth =
    (doc.getStringUnitWidth(title) * doc.getFontSize()) /
    doc.internal.scaleFactor;
  const centerX = (doc.internal.pageSize.width - titleWidth) / 2;
  doc.text(title, centerX, currentY);
  currentY += 10;

  // Gray card (ends before the separator)
  doc.setFillColor(lightGray[0], lightGray[1], lightGray[2]);
  doc.roundedRect(15, currentY, 180, 80, 3, 3, "F");

  // Information content
  doc.setFontSize(11);
  currentY += 10;

  // Function to add info with spacing
  const addInfo = (
    label: string,
    value: string,
    x: number,
    y: number,
    maxWidth: number,
    isBoldLabel = true
  ) => {
    const initialY = y;

    // Bold label with spacing
    if (isBoldLabel) doc.setFont("helvetica", "bold");
    setTextColor(darkGray);
    doc.text(`${label}:`, x, y);

    // Normal value with spacing
    doc.setFont("helvetica", "normal");
    setTextColor([80, 80, 80]);
    const lines = doc.splitTextToSize(value, maxWidth);
    doc.text(lines, x + 25, y); // Fixed space of 25 units

    return initialY + (lines.length > 1 ? lines.length * 5 : 7);
  };

  // Title
  currentY = addInfo("Title", activity.title, 20, currentY, 160, false);

  // Description
  currentY =
    addInfo("Description", activity.description, 20, currentY, 160, false) + 5;

  // Left column
  let leftY = currentY;
  leftY = addInfo("Service", activity.service?.name || "N/A", 20, leftY, 70);
  leftY = addInfo("Status", activity.status?.name || "N/A", 20, leftY, 70);
  leftY = addInfo("Start Date", activity.start_date, 20, leftY, 70);
  leftY = addInfo(
    "End Date",
    activity.end_date || "Not defined",
    20,
    leftY,
    70
  );
  leftY = addInfo("Created At", activity.created_at, 20, leftY, 70);

  // Right column
  let rightY = currentY;
  rightY = addInfo("Mandays", activity.mandays.toString(), 110, rightY, 70);
  rightY = addInfo("Weight", activity.weight?.name || "N/A", 110, rightY, 70);
  rightY = addInfo("Due Date", activity.due_date, 110, rightY, 70);
  rightY = addInfo(
    "Launch Date",
    activity.launch_date || "Not defined",
    110,
    rightY,
    70
  );
  rightY = addInfo("Updated At", activity.updated_at, 110, rightY, 70);

  currentY = Math.max(leftY, rightY) + 10;

  // Ensure gray card ends before the separator
  const grayCardEndY = currentY;
  doc.setDrawColor(lightGray[0], lightGray[1], lightGray[2]);
  doc.line(15, grayCardEndY, 195, grayCardEndY);

  // ================== TASKS SECTION ==================

  currentY += 15; // Additional space

  // Section title
  doc.setFontSize(16);
  setTextColor(blackColor);
  doc.text("Main Tasks", 15, currentY);
  currentY += 10;

  // Prepare table data
  const tasksData = tasks.map((task) => [
    task.title,
    task.description.substring(0, 30) +
      (task.description.length > 30 ? "..." : ""),
    task.start_date,
    task.due_date,
    task.end_date || "Not finished",
    task.status?.name || "-",
    task.channels.map((c) => c.name).join(", ") || "-",
    task.user
      ? `${task.user.firstname.substring(0, 1)}. ${task.user.lastname}`
      : "Unassigned",
    `${task.progress}%`,
    `${task.mandays}d`,
  ]);

  // Tasks table (outside gray card)
  autoTable(doc, {
    startY: currentY,
    head: [
      [
        "Title",
        "Description",
        "Start",
        "Due",
        "End",
        "Status",
        "Channels",
        "Actor",
        "Progress",
        "MD",
      ],
    ],
    body: tasksData,
    headStyles: {
      fillColor: [100, 100, 100],
      textColor: white,
      fontStyle: "bold",
    },
    alternateRowStyles: {
      fillColor: [lightGray[0], lightGray[1], lightGray[2]],
    },
    margin: { left: 15, right: 15 },
    styles: {
      fontSize: 9,
      cellPadding: 2, // More cell spacing
      overflow: "linebreak",
      lineWidth: 0.1,
    },
    columnStyles: {
      0: { cellWidth: 20 },
      1: { cellWidth: 25 },
      2: { cellWidth: 15 },
      3: { cellWidth: 15 },
      4: { cellWidth: 15 },
      5: { cellWidth: 20 },
      6: { cellWidth: 30 },
      7: { cellWidth: 15 },
      8: { cellWidth: 15 },
      9: { cellWidth: 10 },
    },
    tableLineColor: [200, 200, 200], // Lighter table lines
    tableLineWidth: 0.2,
  });

  // Save PDF
  doc.save(
    `Activity_Report_${activity.title.replace(/\s+/g, "_")}_${activityId}.pdf`
  );
}
