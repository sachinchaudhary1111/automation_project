
import xlsx from 'xlsx';
import { fileURLToPath } from 'url';

const filePath = fileURLToPath(
    new URL('../testdata/registerdata.xlsx', import.meta.url)
);

export function readExcelData() {

    // Read Excel workbook
    const workbook = xlsx.readFile(filePath);

    // Get SignupData sheet
    const worksheet = workbook.Sheets['SignupData'];

    // Convert Excel rows into JSON objects
    const data = xlsx.utils.sheet_to_json(worksheet);
    
    return data;
}
