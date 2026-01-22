import { Injectable } from "@angular/core";
import * as CryptoJS from "crypto-js";

@Injectable({
  providedIn: "root",
})
export class EncrDecrService {
  secretKey = CryptoJS.enc.Base64.parse("bXVzdGJlMTZieXRlc2tleQ==");
  constructor() {}
  //The set method is use for encrypt the value.
  set(keys, value) {
    var key = CryptoJS.enc.Base64.parse(keys);
    var iv = CryptoJS.enc.Base64.parse(keys);
    var encrypted = CryptoJS.AES.encrypt(
      CryptoJS.enc.Base64.parse(value.toString()),
      key,
      {
        keySize: 128 / 8,
        iv: iv,
        mode: CryptoJS.mode.ECB,
        padding: CryptoJS.pad.Pkcs7,
      }
    );

    return encrypted.toString();
  }

  //The get method is use for decrypt the value.
  get(keys, value) {
    var key = CryptoJS.enc.Base64.parse(keys);
    var iv = CryptoJS.enc.Base64.parse(keys);
    var decrypted = CryptoJS.AES.decrypt(value, key, {
      keySize: 128 / 8,
      iv: iv,
      mode: CryptoJS.mode.ECB,
      padding: CryptoJS.pad.Pkcs7,
    });

    return decrypted.toString(CryptoJS.enc.Base64);
  }

  decryptData(data) {
    const decryptedData = CryptoJS.AES.decrypt(data, this.secretKey, {
      mode: CryptoJS.mode.ECB,
      padding: CryptoJS.pad.Pkcs7,
    });
    var decryptedText = decryptedData.toString(CryptoJS.enc.Utf8);
    return decryptedText;
  }
}
