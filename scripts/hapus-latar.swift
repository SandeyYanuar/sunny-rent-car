// Menghapus latar foto dengan pengenal subjek bawaan macOS (Vision).
// Pemakaian: hapus-latar <masuk> <keluar.png>
// Butuh macOS 14 atau lebih baru. Berjalan lokal, tanpa akun dan tanpa internet.
import CoreImage
import Foundation
import ImageIO
import UniformTypeIdentifiers
import Vision

let a = CommandLine.arguments
guard a.count == 3 else {
  FileHandle.standardError.write("Pemakaian: hapus-latar <masuk> <keluar.png>\n".data(using: .utf8)!)
  exit(2)
}
func gagal(_ pesan: String) -> Never {
  FileHandle.standardError.write("\(pesan)\n".data(using: .utf8)!)
  exit(1)
}

guard let ci = CIImage(contentsOf: URL(fileURLWithPath: a[1]), options: [.applyOrientationProperty: true]) else {
  gagal("Tidak bisa membaca gambar: \(a[1])")
}
let handler = VNImageRequestHandler(ciImage: ci)
let req = VNGenerateForegroundInstanceMaskRequest()
do { try handler.perform([req]) } catch { gagal("Pengenalan subjek gagal: \(error.localizedDescription)") }
guard let hasil = req.results?.first, !hasil.allInstances.isEmpty else {
  gagal("Tidak menemukan subjek di foto: \(a[1])")
}
do {
  let buf = try hasil.generateMaskedImage(
    ofInstances: hasil.allInstances, from: handler, croppedToInstancesExtent: true)
  let keluar = CIImage(cvPixelBuffer: buf)
  let ctx = CIContext()
  guard let cg = ctx.createCGImage(keluar, from: keluar.extent),
    let tujuan = CGImageDestinationCreateWithURL(
      URL(fileURLWithPath: a[2]) as CFURL, UTType.png.identifier as CFString, 1, nil)
  else { gagal("Tidak bisa menulis: \(a[2])") }
  CGImageDestinationAddImage(tujuan, cg, nil)
  if !CGImageDestinationFinalize(tujuan) { gagal("Tidak bisa menulis: \(a[2])") }
} catch { gagal("Gagal membuat potongan: \(error.localizedDescription)") }
