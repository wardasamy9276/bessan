import toast from 'react-hot-toast';

/**
 * Downloads an Excel file from a given API endpoint.
 * @param url The API endpoint to fetch the Excel file from.
 * @param filename The desired filename for the downloaded file (should end with .xlsx).
 */
export async function downloadExcel(url: string, filename: string): Promise<void> {
    try {
        const response = await fetch(url, {
            method: 'GET',
        });


        const blob = await response.blob();

        const downloadUrl = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = downloadUrl;
        link.download = filename;
        document.body.appendChild(link);
        link.click();

        // Clean up
        document.body.removeChild(link);
        window.URL.revokeObjectURL(downloadUrl);

        toast.success(`تم تنزيل ${filename} بنجاح`);
    } catch {
        toast.error('حدث خطأ غير متوقع أثناء محاولة تصدير الملف');
    }
}
