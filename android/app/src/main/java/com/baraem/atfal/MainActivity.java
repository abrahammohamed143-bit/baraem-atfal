package com.baraem.atfal;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import androidx.webkit.WebViewAssetLoader;

/**
 * براعم — غلاف Android بسيط حوالين التطبيق نفسه.
 *
 * ملفات التطبيق (index.html و app.js و audio/ ...) متخزنة جوه الـ APK في assets،
 * وبتتقدّم للـ WebView من https://appassets.androidplatform.net/assets/ عشان يبقى
 * ليها أصل https حقيقي: التخزين المحلي يفضل محفوظ، والصوت يشتغل، وفيديوهات
 * يوتيوب تلاقي referrer سليم. مفيش أي كود من التطبيق نفسه اتغير.
 */
public class MainActivity extends Activity {

    private static final String START_URL = "https://appassets.androidplatform.net/assets/index.html";
    private static final String ASSETS_HOST = "appassets.androidplatform.net";

    private WebView webView;

    /* منتقي الصور: بنحتفظ بالكول باك بتاع الـ WebView لحد ما المستخدم يختار */
    private static final int REQ_PICK_IMAGES = 1001;
    private ValueCallback<Uri[]> filePathCallback;

    private boolean openImagePicker(ValueCallback<Uri[]> callback) {
        if (filePathCallback != null) {
            filePathCallback.onReceiveValue(null);
        }
        filePathCallback = callback;

        Intent pick = new Intent(Intent.ACTION_GET_CONTENT);
        pick.addCategory(Intent.CATEGORY_OPENABLE);
        pick.setType("image/*");
        pick.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
        try {
            startActivityForResult(Intent.createChooser(pick, "اختار صور"), REQ_PICK_IMAGES);
            return true;
        } catch (ActivityNotFoundException e) {
            filePathCallback = null;
            return false;
        }
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        if (requestCode != REQ_PICK_IMAGES) {
            super.onActivityResult(requestCode, resultCode, data);
            return;
        }
        if (filePathCallback == null) {
            return;
        }
        Uri[] results = null;
        if (resultCode == RESULT_OK && data != null) {
            if (data.getClipData() != null) {
                int count = data.getClipData().getItemCount();
                results = new Uri[count];
                for (int i = 0; i < count; i++) {
                    results[i] = data.getClipData().getItemAt(i).getUri();
                }
            } else if (data.getData() != null) {
                results = new Uri[]{data.getData()};
            }
        }
        filePathCallback.onReceiveValue(results);
        filePathCallback = null;
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        final WebViewAssetLoader assetLoader = new WebViewAssetLoader.Builder()
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();

        webView = new WebView(this);
        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                return assetLoader.shouldInterceptRequest(request.getUrl());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                // إطارات يوتيوب جوه الصفحة تتفتح جوه التطبيق؛ أي لينك خارجي يتفتح بره.
                if (!request.isForMainFrame()) {
                    return false;
                }
                return openOutside(request.getUrl());
            }
        });
        // قسم «صوري» بيضيف صور من جاليري الجهاز عن طريق input type=file جوه الصفحة،
        // فلازم نفتح منتقي الصور بنفسنا (الـ WebView مابيفتحهوش لوحده).
        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback,
                                             FileChooserParams params) {
                return openImagePicker(callback);
            }
        });

        // زرار «افتح في يوتيوب» جوه التطبيق: بيفتح تطبيق يوتيوب نفسه لو متسطّب،
        // ولو مش متسطّب بيفتح اللينك في المتصفح.
        webView.addJavascriptInterface(new YouTubeBridge(), "BaraemApp");

        setContentView(webView);
        webView.loadUrl(START_URL);
    }

    /** الواجهة الوحيدة المتاحة للصفحة: فتح فيديو في يوتيوب بره التطبيق. */
    private class YouTubeBridge {

        @JavascriptInterface
        public void openYouTube(String videoId) {
            if (videoId == null || !videoId.matches("[A-Za-z0-9_-]{11}")) {
                return;
            }
            final Uri page = Uri.parse("https://www.youtube.com/watch?v=" + videoId);
            runOnUiThread(() -> {
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, page));
                } catch (ActivityNotFoundException e) {
                    // مفيش تطبيق يوتيوب ومفيش متصفح: بنحاول بلينك الـ app المباشر
                    try {
                        startActivity(new Intent(Intent.ACTION_VIEW,
                                Uri.parse("vnd.youtube:" + videoId)));
                    } catch (ActivityNotFoundException ignored) {
                        // مفيش حاجة تفتح الفيديو على الجهاز ده
                    }
                }
            });
        }
    }

    private boolean openOutside(Uri uri) {
        if (uri == null) {
            return false;
        }
        if (ASSETS_HOST.equals(uri.getHost())) {
            return false;
        }
        String scheme = uri.getScheme();
        if ("http".equals(scheme) || "https".equals(scheme)) {
            try {
                startActivity(new Intent(Intent.ACTION_VIEW, uri));
            } catch (ActivityNotFoundException ignored) {
                // مفيش تطبيق يقدر يفتح اللينك ده
            }
        }
        return true;
    }

    @Override
    public void onBackPressed() {
        // زرار الرجوع: لو الطفل جوه قسم، يرجّعه للرئيسية؛ ولو في الرئيسية، يقفل التطبيق.
        webView.evaluateJavascript(
                "(function(){var h=(location.hash||'').replace('#','');"
                        + "if(h){var b=document.getElementById('homeBtn');if(b){b.click();}return true;}"
                        + "return false;})()",
                value -> {
                    if (!"true".equals(value)) {
                        finish();
                    }
                });
    }
}
