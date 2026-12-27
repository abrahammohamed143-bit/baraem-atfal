package com.baraem.atfal;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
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
        webView.setWebChromeClient(new WebChromeClient());

        setContentView(webView);
        webView.loadUrl(START_URL);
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
