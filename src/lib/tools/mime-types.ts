/**
 * MIME 타입 레퍼런스
 *
 * @MX:NOTE - MIME 타입 데이터 및 검색 기능
 * @MX:ANCHOR - SPEC-TOOLS-002: MIME 타입 레퍼런스
 * @MX:REASON - MIME 타입 데이터 정확성 및 검색 기능 제공
 */

/**
 * MIME 타입 카테고리
 */
export type MimeCategory = 'text' | 'image' | 'audio' | 'video' | 'application'

/**
 * MIME 타입 타입
 */
export interface MimeType {
  mimeType: string
  extensions: string[]
  description: string
  category: MimeCategory
}

/**
 * MIME 타입 데이터
 */
const MIME_TYPES: MimeType[] = [
  // Text
  {
    mimeType: 'text/html',
    extensions: ['.html', '.htm'],
    description: 'HTML 문서',
    category: 'text',
  },
  {
    mimeType: 'text/css',
    extensions: ['.css'],
    description: 'CSS 스타일시트',
    category: 'text',
  },
  {
    mimeType: 'text/javascript',
    extensions: ['.js', '.mjs'],
    description: 'JavaScript 소스 코드',
    category: 'text',
  },
  {
    mimeType: 'text/plain',
    extensions: ['.txt', '.text'],
    description: '일반 텍스트',
    category: 'text',
  },
  {
    mimeType: 'text/csv',
    extensions: ['.csv'],
    description: 'CSV (쉼표로 구분된 값) 파일',
    category: 'text',
  },
  {
    mimeType: 'text/xml',
    extensions: ['.xml'],
    description: 'XML 문서 (텍스트 형태)',
    category: 'text',
  },
  {
    mimeType: 'text/markdown',
    extensions: ['.md', '.markdown'],
    description: 'Markdown 문서',
    category: 'text',
  },

  // Image
  {
    mimeType: 'image/jpeg',
    extensions: ['.jpg', '.jpeg'],
    description: 'JPEG 이미지',
    category: 'image',
  },
  {
    mimeType: 'image/png',
    extensions: ['.png'],
    description: 'PNG 이미지 (무손실 압축)',
    category: 'image',
  },
  {
    mimeType: 'image/gif',
    extensions: ['.gif'],
    description: 'GIF 이미지 (애니메이션 지원)',
    category: 'image',
  },
  {
    mimeType: 'image/webp',
    extensions: ['.webp'],
    description: 'WebP 이미지 (Google 개발, 고효율 압축)',
    category: 'image',
  },
  {
    mimeType: 'image/svg+xml',
    extensions: ['.svg'],
    description: 'SVG 벡터 이미지',
    category: 'image',
  },
  {
    mimeType: 'image/ico',
    extensions: ['.ico'],
    description: '아이콘 파일',
    category: 'image',
  },
  {
    mimeType: 'image/avif',
    extensions: ['.avif'],
    description: 'AVIF 이미지 (AV1 기반, 높은 압축률)',
    category: 'image',
  },
  {
    mimeType: 'image/tiff',
    extensions: ['.tiff', '.tif'],
    description: 'TIFF 이미지 (무손실)',
    category: 'image',
  },
  {
    mimeType: 'image/bmp',
    extensions: ['.bmp'],
    description: 'BMP 비트맵 이미지',
    category: 'image',
  },

  // Audio
  {
    mimeType: 'audio/mpeg',
    extensions: ['.mp3'],
    description: 'MP3 오디오',
    category: 'audio',
  },
  {
    mimeType: 'audio/ogg',
    extensions: ['.ogg', '.oga'],
    description: 'Ogg Vorbis 오디오',
    category: 'audio',
  },
  {
    mimeType: 'audio/wav',
    extensions: ['.wav'],
    description: 'WAV 오디오 (비압축)',
    category: 'audio',
  },
  {
    mimeType: 'audio/aac',
    extensions: ['.aac'],
    description: 'AAC 오디오 (Advanced Audio Coding)',
    category: 'audio',
  },
  {
    mimeType: 'audio/flac',
    extensions: ['.flac'],
    description: 'FLAC 오디오 (무손실 압축)',
    category: 'audio',
  },
  {
    mimeType: 'audio/webm',
    extensions: ['.weba'],
    description: 'WebM 오디오',
    category: 'audio',
  },

  // Video
  {
    mimeType: 'video/mp4',
    extensions: ['.mp4', '.m4v'],
    description: 'MP4 비디오',
    category: 'video',
  },
  {
    mimeType: 'video/webm',
    extensions: ['.webm'],
    description: 'WebM 비디오 (오픈 소스 포맷)',
    category: 'video',
  },
  {
    mimeType: 'video/ogg',
    extensions: ['.ogv'],
    description: 'Ogg 비디오',
    category: 'video',
  },
  {
    mimeType: 'video/quicktime',
    extensions: ['.mov', '.qt'],
    description: 'QuickTime 비디오 (Apple)',
    category: 'video',
  },
  {
    mimeType: 'video/x-msvideo',
    extensions: ['.avi'],
    description: 'AVI 비디오 (Audio Video Interleave)',
    category: 'video',
  },

  // Application
  {
    mimeType: 'application/json',
    extensions: ['.json'],
    description: 'JSON 데이터',
    category: 'application',
  },
  {
    mimeType: 'application/xml',
    extensions: ['.xml'],
    description: 'XML 문서 (애플리케이션)',
    category: 'application',
  },
  {
    mimeType: 'application/pdf',
    extensions: ['.pdf'],
    description: 'PDF 문서',
    category: 'application',
  },
  {
    mimeType: 'application/zip',
    extensions: ['.zip'],
    description: 'ZIP 압축 파일',
    category: 'application',
  },
  {
    mimeType: 'application/gzip',
    extensions: ['.gz', '.gzip'],
    description: 'Gzip 압축 파일',
    category: 'application',
  },
  {
    mimeType: 'application/javascript',
    extensions: ['.js'],
    description: 'JavaScript (레거시 MIME 타입)',
    category: 'application',
  },
  {
    mimeType: 'application/octet-stream',
    extensions: ['.bin', '.exe', '.dll'],
    description: '임의의 바이너리 데이터',
    category: 'application',
  },
  {
    mimeType: 'application/x-www-form-urlencoded',
    extensions: [],
    description: 'HTML 폼 데이터 (URL 인코딩)',
    category: 'application',
  },
  {
    mimeType: 'multipart/form-data',
    extensions: [],
    description: 'HTML 폼 데이터 (파일 업로드 포함)',
    category: 'application',
  },
  {
    mimeType: 'application/wasm',
    extensions: ['.wasm'],
    description: 'WebAssembly 모듈',
    category: 'application',
  },
  {
    mimeType: 'application/vnd.ms-excel',
    extensions: ['.xls'],
    description: 'Microsoft Excel 스프레드시트',
    category: 'application',
  },
  {
    mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    extensions: ['.xlsx'],
    description: 'Microsoft Excel (Open XML 형식)',
    category: 'application',
  },
  {
    mimeType: 'application/msword',
    extensions: ['.doc'],
    description: 'Microsoft Word 문서',
    category: 'application',
  },
  {
    mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    extensions: ['.docx'],
    description: 'Microsoft Word (Open XML 형식)',
    category: 'application',
  },
  {
    mimeType: 'application/vnd.ms-powerpoint',
    extensions: ['.ppt'],
    description: 'Microsoft PowerPoint 프레젠테이션',
    category: 'application',
  },
  {
    mimeType: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    extensions: ['.pptx'],
    description: 'Microsoft PowerPoint (Open XML 형식)',
    category: 'application',
  },
  {
    mimeType: 'application/x-tar',
    extensions: ['.tar'],
    description: 'TAR 아카이브',
    category: 'application',
  },
  {
    mimeType: 'application/x-7z-compressed',
    extensions: ['.7z'],
    description: '7-Zip 압축 파일',
    category: 'application',
  },
  {
    mimeType: 'application/x-rar-compressed',
    extensions: ['.rar'],
    description: 'RAR 압축 파일',
    category: 'application',
  },
  {
    mimeType: 'application/font-woff',
    extensions: ['.woff'],
    description: 'WOFF 웹 폰트',
    category: 'application',
  },
  {
    mimeType: 'application/font-woff2',
    extensions: ['.woff2'],
    description: 'WOFF2 웹 폰트 (개선된 압축)',
    category: 'application',
  },
]

/**
 * 모든 MIME 타입을 반환합니다
 *
 * @returns MIME 타입 배열
 */
export const getMimeTypes = (): MimeType[] => {
  return MIME_TYPES
}

/**
 * MIME 타입 또는 확장자로 MIME 타입을 검색합니다
 *
 * @param query - 검색어 (MIME 타입 또는 확장자)
 * @returns 검색 결과 배열
 */
export const searchMimeTypes = (query: string): MimeType[] => {
  if (!query.trim()) return MIME_TYPES

  const q = query.toLowerCase().trim()
  return MIME_TYPES.filter(
    (mimeType) =>
      mimeType.mimeType.toLowerCase().includes(q) ||
      mimeType.extensions.some((ext) => ext.toLowerCase().includes(q)) ||
      mimeType.description.toLowerCase().includes(q),
  )
}

/**
 * 파일 확장자로 MIME 타입을 반환합니다
 *
 * @param extension - 파일 확장자 (점 포함 또는 미포함)
 * @returns MIME 타입 객체 또는 undefined
 */
export const getMimeTypeByExtension = (extension: string): MimeType | undefined => {
  const ext = extension.toLowerCase().startsWith('.')
    ? extension.toLowerCase()
    : `.${extension.toLowerCase()}`

  return MIME_TYPES.find((mimeType) => mimeType.extensions.includes(ext))
}
