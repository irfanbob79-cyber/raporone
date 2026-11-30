import * as XLSX from 'xlsx';
import { Siswa, Guru, Rombel, MataPelajaran, TujuanPembelajaran, UserAccount } from '../types';

export interface ValidationIssue {
  row: number;
  field: string;
  message: string;
  severity: 'error' | 'warning';
}

export interface ParsedImportResult<T> {
  data: T[];
  issues: ValidationIssue[];
  totalRows: number;
  validRows: number;
}

// 1. Download Template Siswa (Sesuai Format Dapodik / SIMST SMKN 1 Labuhan Maringgai)
export function downloadTemplateSiswa() {
  const headers = [
    'ID SIMST',
    'NIS',
    'NIPD',
    'NISN',
    'NIK Siswa',
    'No. KK',
    'Nama Lengkap',
    'Tempat Lahir',
    'Tanggal Lahir',
    'Agama',
    'Jenis Kelamin',
    'Kelas',
    'Status',
    'No. HP Siswa',
    'No. HP Orang Tua',
    'Email',
    'Alamat',
    'RT',
    'RW',
    'Dusun',
    'Kelurahan/Desa',
    'Kecamatan',
    'Kode Pos',
    'Nama Ayah',
    'Nama Ibu',
    'Nama Wali'
  ];

  const sampleRows = [
    headers,
    [
      '14', '1376-2', '1376', '3103733752', '1807161904100002', '', 'ADAM MAULANA HAKIM',
      'Mengandung Sari', '2010-04-19', 'Islam', 'L', 'XI DKV 1', 'aktif', '081278273485', '', '',
      'Dusun I', '2', '1', '', 'Kebon Damar', 'Kec. Mataram Baru', '34198',
      'BASARUDIN', 'SITI AMINAH', ''
    ],
    [
      '23', '1381-2', '1381', '0105460428', '1807022701100001', '', 'Afandi Ikbal Andianto',
      'Labuhan Maringgai', '2010-01-27', 'Islam', 'L', 'XI DKV 1', 'aktif', '', '', '',
      'Srigading', '32', '16', '', 'Desa/Kel. Sri Gading', 'Kec. Labuhan Maringgai', '34198',
      'andika ari Hermawan', 'Sri Istiana', ''
    ],
    [
      '53', '1395-2', '1395', '3103337530', '1807025506100001', '1807022910100017', 'ALFIA ZAAHRATUN NISA',
      'Karang Anyar', '2010-05-15', 'Islam', 'P', 'XI DKV 1', 'aktif', '', '', '',
      'Karang Anyar', '36', '18', 'VII', 'Desa/Kel. Karang Anyar', 'Kec. Labuhan Maringgai', '34198',
      'SARJI', 'SATIYAH', ''
    ],
    [
      '15', '1377-2', '1377', '0103563186', '1807020701100001', '1807020806100025', 'ADE JONI SETIAWAN',
      'Karang Anyar', '2010-01-07', 'Islam', 'L', 'XI TSM 2', 'aktif', '082278131060', '', '',
      'Jl. Sritengah', '19', '20', '5', 'Desa/Kel. Karang Anyar', 'Kec. Labuhan Maringgai', '34198',
      'Riyadi', 'Nur Aisah', ''
    ],
    [
      '16', '0117634818-2', '', '0117634818', '1807025802110004', '1807021005120009', 'ADE LIANA',
      'Muara Gading Mas', '2011-02-18', 'Islam', 'P', 'X AKUN', 'aktif', '085832743413', '', '',
      'jalan kuala penet', '15', '8', 'IV', 'Margasari', 'Kec. Labuhan Maringgai', '34198',
      'Ambo Saka', 'NURHAYATI', ''
    ]
  ];

  const ws = XLSX.utils.aoa_to_sheet(sampleRows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Data Siswa');
  XLSX.writeFile(wb, 'Format_Import_Siswa_eRaporOne.xlsx');
}

// 2. Download Template Guru
export function downloadTemplateGuru() {
  const wsData = [
    ['NIP (Kosongkan jika Honorer)', 'NUPTK', 'Nama Lengkap (Tanpa Gelar)', 'Gelar Depan', 'Gelar Belakang', 'Jenis Kelamin (L/P)', 'Email Aktif', 'No Handphone/WA'],
    ['197508102005011005', '4537753655200022', 'Bambang Irawan', '', 'S.T., M.Pd.', 'L', 'bambang.irawan@smkn1labmar.sch.id', '081272345678'],
    ['198203152010012015', '6748760662210083', 'Siti Rahmawati', '', 'S.Kom., M.T.', 'P', 'siti.rahmawati@smkn1labmar.sch.id', '081373456789'],
    ['', '8956766667230112', 'Dewi Lestari', '', 'S.E., Ak.', 'P', 'dewi.lestari@smkn1labmar.sch.id', '081368112233'],
  ];

  const ws = XLSX.utils.aoa_to_sheet(wsData);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Data Guru');
  XLSX.writeFile(wb, 'Format_Import_Guru_eRaporOne.xlsx');
}

// 3. Download Template Nilai per Rombel/Mapel
export function downloadTemplateNilai(
  rombel: Rombel,
  mapel: MataPelajaran,
  siswaList: Siswa[],
  tpList: TujuanPembelajaran[]
) {
  const headers = ['No', 'NISN', 'Nama Siswa', 'Nilai Rapor (0-100)'];
  tpList.forEach((tp) => {
    headers.push(`${tp.kodeTp}: ${tp.deskripsi.slice(0, 25)}... (1=Tercapai, 0=Belum)`);
  });
  headers.push('Deskripsi Khusus Guru (Opsional)');

  const rows: any[][] = [headers];

  siswaList.forEach((siswa, index) => {
    const row: any[] = [index + 1, siswa.nisn, siswa.nama, 80];
    // Default 1 (tercapai) for TPs
    tpList.forEach(() => row.push(1));
    row.push(''); // custom description
    rows.push(row);
  });

  const ws = XLSX.utils.aoa_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  const sheetName = `Nilai_${rombel.kode}_${mapel.kode}`.substring(0, 31);
  XLSX.utils.book_append_sheet(wb, ws, sheetName);
  XLSX.writeFile(wb, `Format_Nilai_${rombel.kode}_${mapel.kode}.xlsx`);
}

// Helper: Parse Date Cell (handles Excel serial numbers, YYYY-MM-DD, DD/MM/YYYY)
function parseDateCell(val: any): string {
  if (!val) return '2007-01-01';
  if (val instanceof Date) {
    return val.toISOString().split('T')[0];
  }
  if (typeof val === 'number') {
    // Excel serial date (days since 1899-12-30)
    const date = new Date(Math.round((val - 25569) * 86400 * 1000));
    if (!isNaN(date.getTime())) {
      return date.toISOString().split('T')[0];
    }
  }
  const s = String(val).trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  if (/^\d{1,2}\/\d{1,2}\/\d{4}$/.test(s)) {
    const parts = s.split('/');
    return `${parts[2]}-${parts[1].padStart(2, '0')}-${parts[0].padStart(2, '0')}`;
  }
  return s || '2007-01-01';
}

// Helper: Match Rombel flexibly (e.g. "XI DKV 1", "X TSM 2", "X AKUN", "X-TO-1")
export function matchRombel(kelasStr: string, existingRombel: Rombel[]): { id: string; name: string } {
  if (!kelasStr || existingRombel.length === 0) {
    return { id: existingRombel[0]?.id || '', name: existingRombel[0]?.nama || '' };
  }

  const clean = kelasStr.trim().toLowerCase().replace(/[^a-z0-9]/g, ''); // e.g. "xidkv1", "xtsm2", "xakun"

  // 1. Direct clean match
  for (const r of existingRombel) {
    const rKode = r.kode.toLowerCase().replace(/[^a-z0-9]/g, '');
    const rNama = r.nama.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (rKode === clean || rNama === clean) return { id: r.id, name: r.nama };
  }

  // Extract grade: 10, 11, 12
  let grade = 0;
  if (clean.startsWith('xii') || clean.includes('12')) grade = 12;
  else if (clean.startsWith('xi') || clean.includes('11')) grade = 11;
  else if (clean.startsWith('x') || clean.includes('10')) grade = 10;

  // Extract trailing section number: 1, 2, 3, etc.
  const numMatch = clean.match(/(\d+)$/);
  const sectionNum = numMatch ? numMatch[1] : '';

  // 2. Filter candidates by grade if detected
  const gradeCandidates = grade ? existingRombel.filter(r => r.tingkat === grade) : existingRombel;

  // Check major/jurusan keywords
  const isTSM = clean.includes('tsm') || clean.includes('to') || clean.includes('otomotif');
  const isDKV = clean.includes('dkv') || clean.includes('desain');
  const isAKL = clean.includes('akun') || clean.includes('akl') || clean.includes('akuntansi');
  const isPBS = clean.includes('pbs') || clean.includes('perbankan');

  const matchesMajor = (r: Rombel) => {
    const rK = (r.kode + ' ' + r.nama).toLowerCase();
    if (isTSM && (rK.includes('tsm') || rK.includes('to') || rK.includes('otomotif'))) return true;
    if (isDKV && (rK.includes('dkv') || rK.includes('desain'))) return true;
    if (isAKL && (rK.includes('akl') || rK.includes('akun') || rK.includes('akuntansi'))) return true;
    if (isPBS && (rK.includes('pbs') || rK.includes('perbankan'))) return true;
    return false;
  };

  const majorCandidates = gradeCandidates.filter(matchesMajor);
  if (majorCandidates.length > 0) {
    // If section number is known (e.g. 2 in 'xtsm2'), try to find candidate with '2'
    if (sectionNum) {
      const secMatch = majorCandidates.find(r => {
        const rK = r.kode.toLowerCase().replace(/[^a-z0-9]/g, '');
        return rK.endsWith(sectionNum);
      });
      if (secMatch) return { id: secMatch.id, name: secMatch.nama };
    }
    return { id: majorCandidates[0].id, name: majorCandidates[0].nama };
  }

  // If major candidates not found in that grade, try any grade with that major
  const anyMajorCandidates = existingRombel.filter(matchesMajor);
  if (anyMajorCandidates.length > 0) {
    return { id: anyMajorCandidates[0].id, name: anyMajorCandidates[0].nama };
  }

  // 3. Fallback contains match
  for (const r of existingRombel) {
    const rKode = r.kode.toLowerCase().replace(/[^a-z0-9]/g, '');
    const rNama = r.nama.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (clean.includes(rKode) || rKode.includes(clean)) return { id: r.id, name: r.nama };
    if (clean.includes(rNama) || rNama.includes(clean)) return { id: r.id, name: r.nama };
  }

  return { id: existingRombel[0].id, name: existingRombel[0].nama };
}

// Universal parser for raw rows (from Excel workbook or pasted CSV/TSV)
export function parseRawSiswaData(
  jsonRows: any[][],
  existingRombel: Rombel[]
): ParsedImportResult<Omit<Siswa, 'id'>> {
  const issues: ValidationIssue[] = [];
  const parsedSiswa: Omit<Siswa, 'id'>[] = [];

  if (!jsonRows || jsonRows.length <= 1) {
    issues.push({
      row: 1,
      field: 'File',
      message: 'File Excel kosong atau tidak memiliki data.',
      severity: 'error'
    });
    return { data: [], issues, totalRows: 0, validRows: 0 };
  }

  // 1. Deteksi Baris Header (cari pada 5 baris pertama)
  let headerRowIdx = -1;
  const colMap = {
    nis: -1,
    nipd: -1,
    nisn: -1,
    nama: -1,
    tempatLahir: -1,
    tanggalLahir: -1,
    agama: -1,
    jk: -1,
    kelas: -1,
    alamat: -1,
    rt: -1,
    rw: -1,
    desa: -1,
    kecamatan: -1,
    namaAyah: -1,
    namaIbu: -1,
    namaWali: -1,
    noHpOrtu: -1,
    noHpSiswa: -1
  };

  for (let r = 0; r < Math.min(jsonRows.length, 5); r++) {
    const row = jsonRows[r];
    if (!row || !Array.isArray(row)) continue;

    const rowStr = row.map(c => String(c || '').toLowerCase()).join(' ');
    if (rowStr.includes('nama') || (rowStr.includes('nis') && rowStr.includes('kelas'))) {
      headerRowIdx = r;
      row.forEach((cell, cIdx) => {
        const val = String(cell || '').trim().toLowerCase();
        if (!val) return;

        if (val === 'nama lengkap' || val === 'nama siswa' || val === 'nama peserta didik' || (val === 'nama' && colMap.nama === -1)) {
          colMap.nama = cIdx;
        } else if (val === 'nisn' || val.includes('nisn')) {
          colMap.nisn = cIdx;
        } else if (val === 'nis' || val.includes('nomor induk siswa') || val === 'no induk') {
          colMap.nis = cIdx;
        } else if (val === 'nipd') {
          colMap.nipd = cIdx;
        } else if (val.includes('jenis kelamin') || val === 'jk' || val === 'l/p' || val === 'gender') {
          colMap.jk = cIdx;
        } else if (val.includes('tempat lahir') || val === 'tmplahir') {
          colMap.tempatLahir = cIdx;
        } else if (val.includes('tanggal lahir') || val.includes('tgl lahir')) {
          colMap.tanggalLahir = cIdx;
        } else if (val.includes('agama')) {
          colMap.agama = cIdx;
        } else if (val === 'kelas' || val.includes('rombel') || val === 'tingkat') {
          colMap.kelas = cIdx;
        } else if (val.includes('nama ayah') || val === 'ayah') {
          colMap.namaAyah = cIdx;
        } else if (val.includes('nama ibu') || val === 'ibu') {
          colMap.namaIbu = cIdx;
        } else if (val.includes('nama wali') || val === 'wali') {
          colMap.namaWali = cIdx;
        } else if (val === 'alamat' || val.includes('alamat lengkap')) {
          colMap.alamat = cIdx;
        } else if (val === 'rt') {
          colMap.rt = cIdx;
        } else if (val === 'rw') {
          colMap.rw = cIdx;
        } else if (val.includes('kelurahan') || val.includes('desa')) {
          colMap.desa = cIdx;
        } else if (val.includes('kecamatan') || val === 'kec') {
          colMap.kecamatan = cIdx;
        } else if (val.includes('no. hp orang tua') || val.includes('hp ortu') || val.includes('hp orang tua')) {
          colMap.noHpOrtu = cIdx;
        } else if (val.includes('no. hp siswa') || val.includes('hp siswa')) {
          colMap.noHpSiswa = cIdx;
        }
      });
      break;
    }
  }

  const isHeaderDetected = colMap.nama !== -1;
  const startRow = headerRowIdx >= 0 ? headerRowIdx + 1 : 1;

  for (let i = startRow; i < jsonRows.length; i++) {
    const row = jsonRows[i];
    const rowNum = i + 1;
    if (!row || !Array.isArray(row) || row.length === 0) continue;

    let nis = '';
    let nisn = '';
    let nama = '';
    let jk = 'L';
    let tempatLahir = '-';
    let tanggalLahir = '2007-01-01';
    let agama = 'Islam';
    let kelas = '';
    let namaAyah = '-';
    let namaIbu = '-';
    let alamat = '-';
    let noHpOrtu = '';

    if (isHeaderDetected) {
      nama = String(row[colMap.nama] || '').trim();
      nisn = String(colMap.nisn >= 0 ? row[colMap.nisn] : '').trim();
      nis = String(colMap.nis >= 0 && row[colMap.nis] ? row[colMap.nis] : (colMap.nipd >= 0 ? row[colMap.nipd] : '')).trim();
      if (colMap.jk >= 0) jk = String(row[colMap.jk] || 'L').trim().toUpperCase();
      if (colMap.tempatLahir >= 0) tempatLahir = String(row[colMap.tempatLahir] || '-').trim();
      if (colMap.tanggalLahir >= 0) tanggalLahir = parseDateCell(row[colMap.tanggalLahir]);
      if (colMap.agama >= 0) agama = String(row[colMap.agama] || 'Islam').trim();
      if (colMap.kelas >= 0) kelas = String(row[colMap.kelas] || '').trim();
      if (colMap.namaAyah >= 0) namaAyah = String(row[colMap.namaAyah] || '').trim() || (colMap.namaWali >= 0 ? String(row[colMap.namaWali] || '').trim() : '-');
      if (colMap.namaIbu >= 0) namaIbu = String(row[colMap.namaIbu] || '-').trim();

      // Rangkai Alamat Lengkap dari RT, RW, Desa, Kecamatan
      const baseAlamat = String(colMap.alamat >= 0 ? row[colMap.alamat] : '').trim();
      const rt = colMap.rt >= 0 ? String(row[colMap.rt] || '').trim() : '';
      const rw = colMap.rw >= 0 ? String(row[colMap.rw] || '').trim() : '';
      const desa = colMap.desa >= 0 ? String(row[colMap.desa] || '').trim() : '';
      const kec = colMap.kecamatan >= 0 ? String(row[colMap.kecamatan] || '').trim() : '';

      const addrParts = [];
      if (baseAlamat && baseAlamat !== '-') addrParts.push(baseAlamat);
      if (rt && rt !== '0') addrParts.push(`RT ${rt}`);
      if (rw && rw !== '0') addrParts.push(`RW ${rw}`);
      if (desa && desa !== '-') addrParts.push(desa);
      if (kec && kec !== '-') addrParts.push(kec);
      alamat = addrParts.join(', ') || '-';

      noHpOrtu = String(colMap.noHpOrtu >= 0 && row[colMap.noHpOrtu] ? row[colMap.noHpOrtu] : (colMap.noHpSiswa >= 0 ? row[colMap.noHpSiswa] : '')).trim();
    } else {
      // Legacy fallback (indeks tetap)
      nis = String(row[0] || '').trim();
      nisn = String(row[1] || '').trim();
      nama = String(row[2] || '').trim();
      jk = String(row[3] || 'L').trim().toUpperCase();
      tempatLahir = String(row[4] || '-').trim();
      tanggalLahir = parseDateCell(row[5]);
      agama = String(row[6] || 'Islam').trim();
      kelas = String(row[7] || '').trim();
      namaAyah = String(row[8] || '-').trim();
      namaIbu = String(row[9] || '-').trim();
      alamat = String(row[10] || '-').trim();
      noHpOrtu = String(row[11] || '').trim();
    }

    if (!nama) continue; // Abaikan baris kosong

    // Normalisasi JK
    if (jk !== 'L' && jk !== 'P') {
      jk = jk.startsWith('P') || jk.includes('PEREMPUAN') ? 'P' : 'L';
    }

    // Match rombel
    const matched = matchRombel(kelas, existingRombel);

    parsedSiswa.push({
      nis: nis || `NIS-${Math.floor(100000 + Math.random() * 900000)}`,
      nisn: nisn || `00${Math.floor(10000000 + Math.random() * 90000000)}`,
      nama,
      jenisKelamin: jk as 'L' | 'P',
      tempatLahir: tempatLahir || '-',
      tanggalLahir: tanggalLahir || '2007-01-01',
      agama: agama || 'Islam',
      rombelId: matched.id,
      namaAyah: namaAyah || '-',
      namaIbu: namaIbu || '-',
      alamat: alamat || '-',
      noHpOrtu
    });
  }

  return {
    data: parsedSiswa,
    issues,
    totalRows: parsedSiswa.length,
    validRows: parsedSiswa.length
  };
}

// 4. Parse Berkas Excel Siswa (.xlsx, .xls)
export async function parseExcelSiswa(
  file: File,
  existingRombel: Rombel[]
): Promise<ParsedImportResult<Omit<Siswa, 'id'>>> {
  const data = await file.arrayBuffer();
  const workbook = XLSX.read(data, { type: 'array' });
  const firstSheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[firstSheetName];
  const jsonRows = XLSX.utils.sheet_to_json<any>(worksheet, { header: 1 });
  return parseRawSiswaData(jsonRows, existingRombel);
}

// 4b. Parse Teks Siswa (CSV / TSV / Tempelan Teks Excel Langsung)
export function parseCsvTextSiswa(
  text: string,
  existingRombel: Rombel[]
): ParsedImportResult<Omit<Siswa, 'id'>> {
  const workbook = XLSX.read(text, { type: 'string' });
  const firstSheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[firstSheetName];
  const jsonRows = XLSX.utils.sheet_to_json<any>(worksheet, { header: 1 });
  return parseRawSiswaData(jsonRows, existingRombel);
}

// 5. Parse Excel Guru
export async function parseExcelGuru(file: File): Promise<ParsedImportResult<Omit<Guru, 'id'>>> {
  const data = await file.arrayBuffer();
  const workbook = XLSX.read(data, { type: 'array' });
  const firstSheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[firstSheetName];
  const jsonRows = XLSX.utils.sheet_to_json<any>(worksheet, { header: 1 });

  const issues: ValidationIssue[] = [];
  const parsedGuru: Omit<Guru, 'id'>[] = [];

  for (let i = 1; i < jsonRows.length; i++) {
    const row = jsonRows[i];
    const rowNum = i + 1;
    if (!row || !row[2]) continue;

    const nip = String(row[0] || '').trim();
    const nuptk = String(row[1] || '').trim();
    const nama = String(row[2] || '').trim();
    const gelarDepan = String(row[3] || '').trim();
    const gelarBelakang = String(row[4] || '').trim();
    let jk = String(row[5] || 'L').trim().toUpperCase();
    const email = String(row[6] || '').trim();
    const noHp = String(row[7] || '').trim();

    if (!nama) {
      issues.push({ row: rowNum, field: 'Nama Lengkap', message: 'Nama guru wajib diisi', severity: 'error' });
      continue;
    }

    if (jk !== 'L' && jk !== 'P') jk = 'L';

    parsedGuru.push({
      nip,
      nuptk,
      nama,
      gelarDepan,
      gelarBelakang,
      jenisKelamin: jk as 'L' | 'P',
      email: email || `${nama.toLowerCase().replace(/[^a-z0-9]/g, '')}@sekolah.id`,
      noHp: noHp || '-'
    });
  }

  return {
    data: parsedGuru,
    issues,
    totalRows: jsonRows.length - 1,
    validRows: parsedGuru.length
  };
}

// 6. Export Legger Nilai to Excel
export function exportLeggerExcel(
  rombel: Rombel,
  siswaList: Siswa[],
  mapelList: MataPelajaran[],
  nilaiList: { [siswaId: string]: { [mapelId: string]: number } },
  kehadiranList: { [siswaId: string]: { sakit: number; izin: number; alfa: number } }
) {
  const headers = ['No', 'NISN', 'Nama Siswa', 'L/P'];
  mapelList.forEach(m => headers.push(m.kode));
  headers.push('Rata-rata', 'Sakit', 'Izin', 'Alfa', 'Total Absen');

  const rows: any[][] = [
    [`LEGER NILAI HASIL BELAJAR - ${rombel.nama.toUpperCase()}`],
    [`Semester: 1 (Ganjil) | Tahun Ajaran: 2024/2025`],
    [],
    headers
  ];

  siswaList.forEach((siswa, index) => {
    const row: any[] = [index + 1, siswa.nisn, siswa.nama, siswa.jenisKelamin];
    let sumScore = 0;
    let countScore = 0;

    mapelList.forEach(m => {
      const score = nilaiList[siswa.id]?.[m.id] || 0;
      row.push(score > 0 ? score : '-');
      if (score > 0) {
        sumScore += score;
        countScore++;
      }
    });

    const avg = countScore > 0 ? Math.round(sumScore / countScore) : 0;
    row.push(avg);

    const keh = kehadiranList[siswa.id] || { sakit: 0, izin: 0, alfa: 0 };
    row.push(keh.sakit, keh.izin, keh.alfa, keh.sakit + keh.izin + keh.alfa);
    rows.push(row);
  });

  const ws = XLSX.utils.aoa_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, `Leger_${rombel.kode}`);
  XLSX.writeFile(wb, `Leger_Nilai_${rombel.kode}.xlsx`);
}

// 7. Export Daftar Akun Pengguna & Kredensial Login
export function exportAccountsExcel(
  accounts: UserAccount[],
  schoolName: string,
  rombelList: Rombel[] = [],
  ekskulList: { id: string; nama: string }[] = []
) {
  const getRoleDisplayName = (role: string) => {
    switch (role) {
      case 'admin': return 'Administrator Sistem';
      case 'kepala_sekolah': return 'Kepala Sekolah';
      case 'waka_kurikulum': return 'Waka Kurikulum';
      case 'wali_kelas': return 'Wali Kelas';
      case 'guru': return 'Guru Mata Pelajaran';
      default: return role;
    }
  };

  const headers = [
    'No',
    'Nama Pengguna',
    'Peran (Role)',
    'Username / NIP Login',
    'Password Login',
    'Tugas Wali Kelas',
    'Tugas Pembina Ekskul',
    'Keterangan Hak Akses',
    'Tautan Portal Login'
  ];

  const rows: any[][] = [
    [`DAFTAR AKUN PENGGUNA & KREDENSIAL LOGIN - ${schoolName.toUpperCase()}`],
    [`Aplikasi: eRaporOne Kurikulum Merdeka | Tanggal Unduh: ${new Date().toLocaleDateString('id-ID')}`],
    [`Website Resmi: https://raporone.hsgserver.my.id/`],
    [],
    headers
  ];

  accounts.forEach((acc, index) => {
    const waliRombel = acc.rombelWaliId ? rombelList.find(r => r.id === acc.rombelWaliId) : undefined;
    const pembina = acc.ekskulId ? ekskulList.find(e => e.id === acc.ekskulId) : undefined;
    const pass = acc.password || (acc.role === 'admin' ? 'admin123' : 'guru123');

    rows.push([
      index + 1,
      acc.nama,
      getRoleDisplayName(acc.role),
      acc.username,
      pass,
      waliRombel?.nama || '-',
      pembina?.nama || '-',
      acc.keterangan || '-',
      'https://raporone.hsgserver.my.id/'
    ]);
  });

  const ws = XLSX.utils.aoa_to_sheet(rows);

  // Set column widths
  ws['!cols'] = [
    { wch: 6 },
    { wch: 32 },
    { wch: 24 },
    { wch: 25 },
    { wch: 18 },
    { wch: 22 },
    { wch: 22 },
    { wch: 40 },
    { wch: 35 }
  ];

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Daftar Akun Pengguna');
  XLSX.writeFile(wb, `Daftar_Akun_Login_eRaporOne_${schoolName.replace(/[^a-zA-Z0-9]/g, '_')}.xlsx`);
}
