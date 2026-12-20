package id.anscan.pro;

import android.content.Context;
import android.os.Handler;
import android.os.Looper;
import android.print.PrintAttributes;
import android.print.PrintDocumentAdapter;
import android.print.PrintJob;
import android.print.PrintManager;
import android.webkit.WebView;

import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/**
 * Menjalankan dialog cetak bawaan Android (termasuk "Simpan sebagai PDF")
 * untuk halaman yang sedang tampil di WebView. Promise selesai saat
 * pekerjaan cetak selesai / dibatalkan.
 */
@CapacitorPlugin(name = "AnscanPrint")
public class AnscanPrintPlugin extends Plugin {

    private static final long MAX_WAIT_MS = 10 * 60 * 1000L;

    @PluginMethod
    public void print(final PluginCall call) {
        final String name = call.getString("name", "Anscan Pro");
        getActivity().runOnUiThread(new Runnable() {
            @Override
            public void run() {
                try {
                    WebView webView = getBridge().getWebView();
                    PrintManager pm = (PrintManager) getActivity().getSystemService(Context.PRINT_SERVICE);
                    PrintDocumentAdapter adapter = webView.createPrintDocumentAdapter(name);
                    final PrintJob job = pm.print(name, adapter, new PrintAttributes.Builder().build());
                    final Handler handler = new Handler(Looper.getMainLooper());
                    final long startedAt = System.currentTimeMillis();
                    handler.postDelayed(new Runnable() {
                        @Override
                        public void run() {
                            boolean finished = job.isCompleted() || job.isCancelled() || job.isFailed();
                            if (finished || System.currentTimeMillis() - startedAt > MAX_WAIT_MS) {
                                call.resolve();
                            } else {
                                handler.postDelayed(this, 700);
                            }
                        }
                    }, 700);
                } catch (Exception e) {
                    call.reject(String.valueOf(e.getMessage()));
                }
            }
        });
    }
}
