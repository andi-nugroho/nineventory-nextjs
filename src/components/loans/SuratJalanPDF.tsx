"use client";
import {
  Document, Page, Text, View, StyleSheet, PDFDownloadLink,
} from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: { padding: 48, fontSize: 11, fontFamily: "Helvetica" },
  title: { fontSize: 20, fontWeight: "bold", textAlign: "center", marginBottom: 4 },
  subtitle: { fontSize: 11, textAlign: "center", marginBottom: 24, color: "#555" },
  meta: { marginBottom: 4 },
  tableHeader: { flexDirection: "row", backgroundColor: "#f3f4f6", padding: 6, fontWeight: "bold", marginTop: 16 },
  tableRow: { flexDirection: "row", borderBottom: "1px solid #e5e7eb", padding: 6 },
  col1: { flex: 3 },
  col2: { flex: 1 },
  signatures: { flexDirection: "row", justifyContent: "space-between", marginTop: 60 },
  sigBox: { alignItems: "center", width: 150 },
  sigLine: { borderBottom: "1px solid #000", width: 120, marginTop: 48, marginBottom: 4 },
});

interface Loan {
  id: string;
  createdAt: Date | string;
  notes?: string | null;
  user: { name: string; email: string };
  loanDetails: Array<{ quantity: number; inventory: { name: string; category: string } }>;
}

const SuratJalanDoc = ({ loan }: { loan: Loan }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <Text style={styles.title}>NINEVENTORY</Text>
      <Text style={styles.subtitle}>Surat Jalan / Bukti Peminjaman Barang</Text>
      <Text style={styles.meta}>No. Transaksi : {loan.id}</Text>
      <Text style={styles.meta}>Nama Peminjam : {loan.user.name}</Text>
      <Text style={styles.meta}>Email          : {loan.user.email}</Text>
      <Text style={styles.meta}>
        Tanggal : {new Date(loan.createdAt).toLocaleDateString("id-ID", { dateStyle: "long" })}
      </Text>
      {loan.notes && <Text style={styles.meta}>Catatan : {loan.notes}</Text>}
      <View style={styles.tableHeader}>
        <Text style={styles.col1}>Nama Barang</Text>
        <Text style={styles.col2}>Jumlah</Text>
      </View>
      {loan.loanDetails.map((d, i) => (
        <View key={i} style={styles.tableRow}>
          <Text style={styles.col1}>{d.inventory.name}</Text>
          <Text style={styles.col2}>{d.quantity}</Text>
        </View>
      ))}
      <View style={styles.signatures}>
        <View style={styles.sigBox}>
          <Text>Peminjam</Text>
          <View style={styles.sigLine} />
          <Text>{loan.user.name}</Text>
        </View>
        <View style={styles.sigBox}>
          <Text>Penanggung Jawab</Text>
          <View style={styles.sigLine} />
          <Text>Admin NINEVENTORY</Text>
        </View>
      </View>
    </Page>
  </Document>
);

export function SuratJalanButton({ loan }: { loan: Loan }) {
  // @ts-ignore - Ignore type as component matches logic
  return (
    <PDFDownloadLink
      document={<SuratJalanDoc loan={loan} />}
      fileName={`surat-jalan-${loan.id}.pdf`}
      className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition"
    >
      {/* @ts-ignore */}
      {({ loading }) => (loading ? "Menyiapkan PDF..." : "Download Surat Jalan")}
    </PDFDownloadLink>
  );
}
