import { TripPlan } from "@/types/trip";
import { getVerifiedPlacePhoto } from "@/lib/data/placesData";

function withVerifiedTripPhotos(trip: TripPlan): TripPlan {
  const items = trip.items.map((item) => {
    const photo = getVerifiedPlacePhoto(item.placeSlug);
    return photo ? { ...item, coverImage: photo.src } : item;
  });
  const coverPhoto = items
    .map((item) => getVerifiedPlacePhoto(item.placeSlug)?.src)
    .find((src) => src);

  return {
    ...trip,
    coverImage: coverPhoto || trip.coverImage,
    items,
  };
}

export const CURATED_TRIPS: TripPlan[] = [
  {
    id: "curated-khao-chong-lom-daytrip",
    title: "เที่ยว 1 วัน: สัมผัสธรรมชาตินครนายกและล่องเรือไปเขาช่องลม",
    description:
      "เริ่มต้นชมวิวที่เขื่อนขุนด่านปราการชล นั่งเรือไปเขาช่องลม แวะน้ำตกสาริกา และพักผ่อนที่เอเดนฟาร์ม",
    coverImage:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80",
    duration: "1 วัน",
    tags: ["ธรรมชาติ", "ถ่ายรูปสวย", "เที่ยววันเดียว"],
    estimatedBudget: "350 - 550 บาท / คน",
    bestTimeToVisit: "มิถุนายน - พฤศจิกายน (ทุ่งหญ้าและลำธารเขียวชอุ่มที่สุด)",
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
    items: [
      {
        id: "c-item-1",
        placeId: "p1000000-0000-0000-0000-000000000002",
        placeSlug: "khun-dan-prakarn-chon-dam",
        placeName: "เขื่อนขุนด่านปราการชล",
        coverImage:
          "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80",
        categoryName: "ธรรมชาติและจุดชมวิว",
        categoryIcon: "⛰️",
        district: "เมืองนครนายก",
        timeSlot: "08:30 น.",
        note: "ชมวิวสันเขื่อนยามเช้า อากาศกำลังสบาย และเตรียมตัวซื้อตั๋วเรือ",
        googleMapsUrl: "https://maps.google.com/?q=14.3142,101.3210",
      },
      {
        id: "c-item-2",
        placeId: "p1000000-0000-0000-0000-000000000001",
        placeSlug: "khao-chong-lom",
        placeName: "เขาช่องลม (Greenland นครนายก)",
        coverImage:
          "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80",
        categoryName: "ธรรมชาติและจุดชมวิว",
        categoryIcon: "⛰️",
        district: "เมืองนครนายก",
        timeSlot: "09:30 น.",
        note: "นั่งเรือหางยาวเข้าไป เดินถ่ายรูปตามโขดหินและทุ่งหญ้าเขียว แนะนำรองเท้าที่เดินสะดวก",
        googleMapsUrl: "https://maps.google.com/?q=14.3168,101.3215",
      },
      {
        id: "c-item-3",
        placeId: "p1000000-0000-0000-0000-000000000003",
        placeSlug: "sarika-waterfall",
        placeName: "น้ำตกสาริกา",
        coverImage:
          "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=80",
        categoryName: "น้ำตกและลำธาร",
        categoryIcon: "🌊",
        district: "เมืองนครนายก",
        timeSlot: "13:00 น.",
        note: "พักทานอาหารกลางวันหน้าทางเข้าน้ำตก และเดินขึ้นชมน้ำตก 9 ชั้นสัมผัสละอองน้ำเย็นสดชื่น",
        googleMapsUrl: "https://maps.google.com/?q=14.3056,101.3005",
      },
      {
        id: "c-item-4",
        placeId: "p1000000-0000-0000-0000-000000000009",
        placeSlug: "aden-farm",
        placeName: "เอเดนฟาร์ม (Aden Farm)",
        coverImage:
          "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1000&q=80",
        categoryName: "คาเฟ่และร้านอาหาร",
        categoryIcon: "☕",
        district: "เมืองนครนายก",
        timeSlot: "15:45 น.",
        note: "แวะดื่มกาแฟเย็นๆ เดินเล่นสะพานไม้ไผ่กลางทุ่งนา ถ่ายรูปกับร่มสีสันก่อนเดินทางกลับ",
        googleMapsUrl: "https://maps.google.com/?q=14.2120,101.1250",
      },
    ],
  },
  {
    id: "curated-sacred-temples-daytrip",
    title: "เที่ยว 1 วัน: ไหว้พระและชมซุ้มป่าไผ่นครนายก",
    description:
      "สักการะวัดจุฬาภรณ์วนารามและวัดมณีวงศ์ ก่อนพักผ่อนชมวิวช่วงเย็นที่อ่างเก็บน้ำห้วยปรือ",
    coverImage:
      "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1000&q=80",
    duration: "1 วัน",
    tags: ["ไหว้พระ", "ครอบครัว", "ถ่ายรูปสวย"],
    estimatedBudget: "150 - 300 บาท / คน",
    bestTimeToVisit: "ตลอดทั้งปี (แนะนำช่วงเช้าและเย็น แดดไม่ร้อน)",
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
    items: [
      {
        id: "c-item-21",
        placeId: "p1000000-0000-0000-0000-000000000007",
        placeSlug: "wat-chulaphorn-wanaram",
        placeName: "วัดจุฬาภรณ์วนาราม (ซุ้มป่าไผ่)",
        coverImage:
          "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1000&q=80",
        categoryName: "วัดและโบราณสถาน",
        categoryIcon: "🛕",
        district: "บ้านนา",
        timeSlot: "09:00 น.",
        note: "ทำบุญไหว้พระ และเดินถ่ายภาพบรรยากาศร่มรื่นในอุโมงค์ป่าไผ่ฟีลญี่ปุ่น",
        googleMapsUrl: "https://maps.google.com/?q=14.2460,101.0710",
      },
      {
        id: "c-item-22",
        placeId: "p1000000-0000-0000-0000-000000000006",
        placeSlug: "wat-maniwong",
        placeName: "วัดมณีวงศ์ (วังพญานาค)",
        coverImage:
          "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1000&q=80",
        categoryName: "วัดและโบราณสถาน",
        categoryIcon: "🛕",
        district: "เมืองนครนายก",
        timeSlot: "11:30 น.",
        note: "กราบสักการะองค์พญานาค และชมความวิจิตรของถ้ำเมืองบาดาลจำลองนับพันองค์",
        googleMapsUrl: "https://maps.google.com/?q=14.1750,101.2180",
      },
      {
        id: "c-item-23",
        placeId: "p1000000-0000-0000-0000-000000000008",
        placeSlug: "huai-prue-reservoir",
        placeName: "อ่างเก็บน้ำห้วยปรือ",
        coverImage:
          "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1000&q=80",
        categoryName: "ธรรมชาติและจุดชมวิว",
        categoryIcon: "⛰️",
        district: "เมืองนครนายก",
        timeSlot: "16:00 น.",
        note: "รับลมเย็นริมอ่างเก็บน้ำ ชมวิวภูเขาสะท้อนน้ำยามเย็น เหมาะแก่การพักผ่อนและถ่ายรูปชิลๆ",
        googleMapsUrl: "https://maps.google.com/?q=14.3015,101.2420",
      },
    ],
  },
  {
    id: "curated-nature-adventure-2days",
    title: "เที่ยว 2 วัน 1 คืน: เล่นน้ำตกและล่องแก่งที่นครนายก",
    description:
      "แวะเที่ยวน้ำตกนางรองและอุทยานวังตะไคร้ในวันแรก จากนั้นชมเขื่อนขุนด่านปราการชลและนั่งเรือไปเขาช่องลมในวันที่สอง",
    coverImage:
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1000&q=80",
    duration: "2 วัน 1 คืน",
    tags: ["2 วัน 1 คืน", "แอดเวนเจอร์", "ล่องแก่ง", "ธรรมชาติ"],
    estimatedBudget: "1,200 - 2,000 บาท / คน (รวมที่พัก)",
    bestTimeToVisit: "สิงหาคม - ธันวาคม",
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
    items: [
      {
        id: "c-item-31",
        placeId: "p1000000-0000-0000-0000-000000000004",
        placeSlug: "nang-rong-waterfall",
        placeName: "น้ำตกนางรอง",
        coverImage:
          "https://images.unsplash.com/photo-1546587348-d12660c30c50?auto=format&fit=crop&w=1000&q=80",
        categoryName: "น้ำตกและลำธาร",
        categoryIcon: "🌊",
        district: "เมืองนครนายก",
        timeSlot: "วันที่ 1 - 10:30 น.",
        note: "เดินข้ามสะพานแขวนและเล่นน้ำตกเบาๆ บรรยากาศร่มรื่น",
        googleMapsUrl: "https://maps.google.com/?q=14.3312,101.3120",
      },
      {
        id: "c-item-32",
        placeId: "p1000000-0000-0000-0000-000000000005",
        placeSlug: "wang-ta-krai",
        placeName: "อุทยานวังตะไคร้",
        coverImage:
          "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1000&q=80",
        categoryName: "น้ำตกและลำธาร",
        categoryIcon: "🌊",
        district: "เมืองนครนายก",
        timeSlot: "วันที่ 1 - 13:30 น.",
        note: "เช่าห่วงยางล่องแก่งตามลำน้ำวังตะไคร้ สนุกสนานสดชื่น",
        googleMapsUrl: "https://maps.google.com/?q=14.3245,101.3050",
      },
      {
        id: "c-item-33",
        placeId: "p1000000-0000-0000-0000-000000000002",
        placeSlug: "khun-dan-prakarn-chon-dam",
        placeName: "เขื่อนขุนด่านปราการชล",
        coverImage:
          "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80",
        categoryName: "ธรรมชาติและจุดชมวิว",
        categoryIcon: "⛰️",
        district: "เมืองนครนายก",
        timeSlot: "วันที่ 2 - 08:00 น.",
        note: "ตื่นเช้าชมหมอกเหนืออ่างเก็บน้ำบนสันเขื่อน",
        googleMapsUrl: "https://maps.google.com/?q=14.3142,101.3210",
      },
      {
        id: "c-item-34",
        placeId: "p1000000-0000-0000-0000-000000000001",
        placeSlug: "khao-chong-lom",
        placeName: "เขาช่องลม (Greenland นครนายก)",
        coverImage:
          "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80",
        categoryName: "ธรรมชาติและจุดชมวิว",
        categoryIcon: "⛰️",
        district: "เมืองนครนายก",
        timeSlot: "วันที่ 2 - 09:30 น.",
        note: "ลงเรือไปสัมผัสความงามของเขาช่องลมช่วงเช้า แดดไม่ร้อนและคนยังไม่เยอะ",
        googleMapsUrl: "https://maps.google.com/?q=14.3168,101.3215",
      },
    ],
  },
  {
    id: "curated-family-waterfalls-daytrip",
    title: "เที่ยว 1 วัน: น้ำตกสำหรับครอบครัวและคาเฟ่ริมน้ำ",
    description:
      "ใช้เวลาที่น้ำตกนางรองและอุทยานวังตะไคร้ แวะน้ำตกสาริกา ก่อนพักจิบเครื่องดื่มที่คาเฟ่ริมน้ำ",
    coverImage:
      "https://images.unsplash.com/photo-1546587348-d12660c30c50?auto=format&fit=crop&w=1000&q=80",
    duration: "1 วัน",
    tags: ["ครอบครัว", "น้ำตก", "คาเฟ่"],
    estimatedBudget: "ประมาณ 300 - 700 บาท / คน (ไม่รวมค่าเดินทาง)",
    bestTimeToVisit: "ช่วงเช้าถึงบ่าย และควรตรวจสอบสภาพอากาศกับประกาศของสถานที่ก่อนเล่นน้ำ",
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
    items: [
      {
        id: "c-item-41",
        placeId: "p1000000-0000-0000-0000-000000000004",
        placeSlug: "nang-rong-waterfall",
        placeName: "น้ำตกนางรอง",
        coverImage:
          "https://images.unsplash.com/photo-1546587348-d12660c30c50?auto=format&fit=crop&w=1000&q=80",
        categoryName: "น้ำตกและลำธาร",
        categoryIcon: "🌊",
        district: "เมืองนครนายก",
        timeSlot: "09:00 น.",
        note: "เริ่มเดินชมทางเลียบลำธารและพักผ่อนบริเวณน้ำตก ตรวจสอบระดับน้ำก่อนลงเล่น",
        googleMapsUrl: "https://maps.google.com/?q=14.3312,101.3120",
      },
      {
        id: "c-item-42",
        placeId: "p1000000-0000-0000-0000-000000000005",
        placeSlug: "wang-ta-krai",
        placeName: "อุทยานวังตะไคร้",
        coverImage:
          "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1000&q=80",
        categoryName: "น้ำตกและลำธาร",
        categoryIcon: "🌊",
        district: "เมืองนครนายก",
        timeSlot: "11:30 น.",
        note: "เดินเล่นในสวนและเลือกกิจกรรมริมน้ำตามความเหมาะสมของสภาพอากาศ",
        googleMapsUrl: "https://maps.google.com/?q=14.3245,101.3050",
      },
      {
        id: "c-item-43",
        placeId: "p1000000-0000-0000-0000-000000000003",
        placeSlug: "sarika-waterfall",
        placeName: "น้ำตกสาริกา",
        coverImage:
          "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=80",
        categoryName: "น้ำตกและลำธาร",
        categoryIcon: "🌊",
        district: "เมืองนครนายก",
        timeSlot: "14:00 น.",
        note: "แวะชมชั้นน้ำตกตามกำลังและเวลาที่มี",
        googleMapsUrl: "https://maps.google.com/?q=14.3056,101.3005",
      },
      {
        id: "c-item-44",
        placeId: "p1000000-0000-0000-0000-000000000016",
        placeSlug: "224-cafe-nakhon-nayok",
        placeName: "224 Cafe (คาเฟ่ริมน้ำ)",
        coverImage:
          "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1000&q=80",
        categoryName: "คาเฟ่และร้านอาหาร",
        categoryIcon: "☕",
        district: "เมืองนครนายก",
        timeSlot: "16:30 น.",
        note: "ปิดท้ายทริปด้วยเครื่องดื่มและพักผ่อนริมแม่น้ำ",
        googleMapsUrl: "https://maps.google.com/?q=14.2980,101.2850",
      },
    ],
  },
  {
    id: "curated-temples-and-sai-thong-daytrip",
    title: "เที่ยว 1 วัน: ไหว้พระ 2 วัดและชมอ่างเก็บน้ำทรายทอง",
    description:
      "สักการะหลวงพ่อปากแดงที่วัดพราหมณี แวะชมวัดเขาทุเรียน และพักชมวิวธรรมชาติที่อ่างเก็บน้ำทรายทอง",
    coverImage:
      "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1000&q=80",
    duration: "1 วัน",
    tags: ["ไหว้พระ", "วัดสวย", "ชมวิว"],
    estimatedBudget: "ประมาณ 100 - 300 บาท / คน (ไม่รวมค่าเดินทาง)",
    bestTimeToVisit: "ช่วงเช้าสำหรับไหว้พระ และช่วงเย็นสำหรับแวะชมวิว",
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
    items: [
      {
        id: "c-item-51",
        placeId: "p1000000-0000-0000-0000-000000000013",
        placeSlug: "wat-phrammani-luang-phor-pak-daeng",
        placeName: "วัดพราหมณี (หลวงพ่อปากแดง)",
        coverImage:
          "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1000&q=80",
        categoryName: "วัดและโบราณสถาน",
        categoryIcon: "🛕",
        district: "เมืองนครนายก",
        timeSlot: "09:00 น.",
        note: "เริ่มต้นไหว้หลวงพ่อปากแดงและตรวจสอบเวลาเปิดเข้าชมก่อนเดินทาง",
        googleMapsUrl: "https://maps.google.com/?q=14.2380,101.2350",
      },
      {
        id: "c-item-52",
        placeId: "p1000000-0000-0000-0000-000000000014",
        placeSlug: "wat-khao-thurian-pink-temple",
        placeName: "วัดเขาทุเรียน (วัดสีชมพู)",
        coverImage:
          "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1000&q=80",
        categoryName: "วัดและโบราณสถาน",
        categoryIcon: "🛕",
        district: "เมืองนครนายก",
        timeSlot: "11:30 น.",
        note: "ชมสถาปัตยกรรมสีชมพูและแต่งกายสุภาพเมื่อเข้าวัด",
        googleMapsUrl: "https://maps.google.com/?q=14.2750,101.2290",
      },
      {
        id: "c-item-53",
        placeId: "p1000000-0000-0000-0000-000000000012",
        placeSlug: "sai-thong-reservoir",
        placeName: "อ่างเก็บน้ำทรายทอง",
        coverImage:
          "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=1000&q=80",
        categoryName: "ธรรมชาติและจุดชมวิว",
        categoryIcon: "⛰️",
        district: "เมืองนครนายก",
        timeSlot: "16:00 น.",
        note: "พักผ่อนชมวิวช่วงเย็นและตรวจสอบการเข้าใช้พื้นที่ก่อนเดินทาง",
        googleMapsUrl: "https://maps.google.com/?q=14.3180,101.2610",
      },
    ],
  },
];

export function getCuratedTrips(): TripPlan[] {
  return CURATED_TRIPS.map(withVerifiedTripPhotos);
}

export function getCuratedTripById(id: string): TripPlan | null {
  const trip = CURATED_TRIPS.find((item) => item.id === id);
  return trip ? withVerifiedTripPhotos(trip) : null;
}

export function generateGoogleMapsRouteUrl(items: { googleMapsUrl?: string; placeName: string }[]): string {
  if (!items || items.length === 0) return "https://maps.google.com";

  // Extract coordinates or names
  const destinations = items.map((item) => {
    if (item.googleMapsUrl && item.googleMapsUrl.includes("?q=")) {
      return item.googleMapsUrl.split("?q=")[1];
    }
    return encodeURIComponent(item.placeName + " นครนายก");
  });

  if (destinations.length === 1) {
    return `https://www.google.com/maps/search/?api=1&query=${destinations[0]}`;
  }

  const origin = destinations[0];
  const destination = destinations[destinations.length - 1];
  const waypoints = destinations.slice(1, -1).join("|");

  let url = `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}`;
  if (waypoints) {
    url += `&waypoints=${waypoints}`;
  }
  return url;
}
