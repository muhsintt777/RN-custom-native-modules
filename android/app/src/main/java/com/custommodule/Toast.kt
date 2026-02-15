package com.custommodule

import android.widget.Toast
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.bridge.UiThreadUtil

class ToastModule(reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext) {

    companion object {
        const val NAME = "ToastModule"
    }

    override fun getName(): String = NAME

    // Show a short toast
    @ReactMethod
    fun showShort(message: String?) {
        val text = message ?: "No message provided"
        UiThreadUtil.runOnUiThread {
            Toast.makeText(reactApplicationContext, text, Toast.LENGTH_SHORT).show()
        }
    }

    // Show a long toast
    @ReactMethod
    fun showLong(message: String?) {
        val text = message ?: "No message provided"
        UiThreadUtil.runOnUiThread {
            Toast.makeText(reactApplicationContext, text, Toast.LENGTH_LONG).show()
        }
    }
}