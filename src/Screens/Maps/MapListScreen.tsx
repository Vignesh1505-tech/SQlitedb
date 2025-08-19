/* screens/MapMarkersScreen.tsx */
import React, { useEffect, useState, useMemo } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  ActivityIndicator,
  View,
  Text,
} from 'react-native';
import { WebView } from 'react-native-webview';
import { getAllStudents } from '../../db';   // ← your DB helper

type StudentRow = {
  id: number;
  name: string;
  location: string;          // '{"lat":11.63,"lng":78.88}'
  profilePic?: string;       // http(s)… or file://…
};

type Props = { route?: { params?: { studentId?: number } } };

export default function MapMarkersScreen({ route }: Props) {
  const selectedId = route?.params?.studentId;      // undefined → “show all”

  const [students, setStudents] = useState<StudentRow[] | null>(null);

  /* ─────── read SQLite once ─────── */
  useEffect(() => {
    (async () => {
      try {
        const rows = await getAllStudents();
        setStudents(rows);
      } catch (e) {
        console.log('DB read error', e);
        setStudents([]);              // still render something
      }
    })();
  }, []);

  /* ─────── transform rows → persons array ─────── */
  const persons = useMemo(() => {
    if (!students) return [];

    const visibleRows = selectedId
      ? students.filter(s => s.id === selectedId)
      : students;

    return visibleRows.map(r => {
      /* coords */
      let lat = 0, lng = 0;
      try {
        const loc = JSON.parse(r.location ?? '{}');
        lat = +loc.lat;
        lng = +loc.lng;
      } catch (_) { /* leave at 0,0 */ }

      /* keep photo as-is (remote URL or file://) */
      return { id: r.id, name: r.name, lat, lng, photo: r.profilePic };
    });
  }, [students, selectedId]);

  /* ─────── inline HTML (string) ─────── */
  const html = useMemo(() => buildHtml(persons), [persons]);

  /* ─────── loading indicator ─────── */
  if (students === null) {
    return (
      <SafeAreaView style={styles.root}>
        <View style={styles.loader}>
          <ActivityIndicator size="large" />
          <Text style={{ marginTop: 10 }}>Loading map…</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.root}>
      <WebView originWhitelist={['*']} source={{ html }} style={{ flex: 1 }} />
    </SafeAreaView>
  );
}

/* ─────── build the Leaflet page ─────── */
function buildHtml(persons: any[]) {
  const dataJson = JSON.stringify(persons);
  return `
<!DOCTYPE html><html><head>
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"/>
  <style>
    html,body,#map{height:100%;margin:0}
    .avatar-marker{position:relative;width:64px;height:74px;}
    .avatar{width:64px;height:64px;border-radius:50%;
            border:3px solid #45a3a3;background-size:cover;background-position:center;}
    .pointer{position:absolute;top:64px;left:50%;transform:translateX(-50%);
             width:0;height:0;border-left:8px solid transparent;border-right:8px solid transparent;
             border-top:10px solid #45a3a3;}
    .popup{display:flex;align-items:center;padding:15px 8px;
           background:#c7e4e4;border-radius:6px;font-family:sans-serif}
    .popup span{font-size:15px;font-weight:500;color:#004544}
    .leaflet-popup-content-wrapper{background:transparent;border:none;box-shadow:none}
    .leaflet-popup-tip{display:none}
  </style>
</head><body>
  <div id="map"></div>
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <script>
    const persons = ${dataJson};
    const {lat=20.5937,lng=78.9629} = persons[0] || {};
    const map = L.map('map').setView([lat,lng], 15);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19}).addTo(map);

    function makeIcon(p){
      return L.divIcon({
        className:'',
        iconSize:[64,74],
        iconAnchor:[32,74],
        popupAnchor:[0,-76],
        html:
          '<div class="avatar-marker">'+
            '<div class="avatar" style="background-image:url('+(p.photo||'')+')"></div>'+
            '<div class="pointer"></div>'+
          '</div>'
      });
    }

    persons.forEach(p=>{
      if(!p.lat || !p.lng) return;
      L.marker([p.lat,p.lng],{icon:makeIcon(p)})
        .addTo(map)
        .bindPopup('<div class="popup"><span>'+p.name+'</span></div>');
    });
  </script>
</body></html>`;
}

/* ─────── styles ─────── */
const styles = StyleSheet.create({
  root  : { flex: 1, backgroundColor: '#fff' },
  loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
// import React, { useEffect, useState } from 'react';
// import { SafeAreaView, StyleSheet, ActivityIndicator, View, Text } from 'react-native';
// import { WebView } from 'react-native-webview';
// import { getAllStudents } from '../../db';
// import { fileToDataUri } from '../../components/fileToDataUri';

// type StudentRow = {
//   id: number;
//   name: string;
//   location: string;
//   profilePic?: string;
// };

// type Props = {
//   route?: { params?: { studentId?: number } };
// };

// export default function MapMarkersScreen({ route }: Props) {
//   const [students, setStudents] = useState<StudentRow[] | null>(null);
//   const [html, setHtml] = useState<string | null>(null);
//   const selectedId = route?.params?.studentId;

//   useEffect(() => {
//     (async () => {
//       try {
//         const rawRows = await getAllStudents();

//         const filtered = selectedId
//           ? rawRows.filter(s => s.id === selectedId)
//           : rawRows;

//         const processed = await Promise.all(filtered.map(async s => {
//           let lat = 0, lng = 0;
//           try {
//             const parsed = JSON.parse(s.location ?? '{}');
//             lat = +parsed.lat;
//             lng = +parsed.lng;
//           } catch (_) {}

//           let photo = s.profilePic;
//           if (photo?.startsWith('file://')) {
//             photo = await fileToDataUri(photo);
//           }

//           return { id: s.id, name: s.name, lat, lng, photo };
//         }));

//         setStudents(processed);
//         setHtml(buildHtml(processed));
//       } catch (err) {
//         console.log('Failed to load students:', err);
//         setStudents([]);
//       }
//     })();
//   }, [selectedId]);

//   if (!html) {
//     return (
//       <SafeAreaView style={styles.root}>
//         <View style={styles.loader}>
//           <ActivityIndicator size="large" />
//           <Text>Loading map…</Text>
//         </View>
//       </SafeAreaView>
//     );
//   }

//   return (
//     <SafeAreaView style={styles.root}>
//       <WebView originWhitelist={['*']} source={{ html }} style={{ flex: 1 }} />
//     </SafeAreaView>
//   );
// }

// /* HTML Map Generator */
// function buildHtml(persons: any[]) {
//   const dataJson = JSON.stringify(persons);
//   return `
// <!DOCTYPE html>
// <html><head>
//   <meta name="viewport" content="width=device-width, initial-scale=1" />
//   <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"/>
//   <style>
//     html, body, #map { height: 100%; margin: 0 }
//     .avatar-marker { position: relative; width: 64px; height: 74px; }
//     .avatar {
//       width: 64px; height: 64px; border-radius: 50%;
//       border: 3px solid #45a3a3;
//       background-size: cover;
//       background-position: center;
//     }
//     .pointer {
//       position: absolute; top: 64px; left: 50%;
//       transform: translateX(-50%);
//       width: 0; height: 0;
//       border-left: 8px solid transparent;
//       border-right: 8px solid transparent;
//       border-top: 10px solid #45a3a3;
//     }
//     .popup {
//       display: flex;
//       align-items: center;
//       padding: 15px 8px;
//       background: #c7e4e4;
//       border-radius: 6px;
//       font-family: sans-serif;
//     }
//     .popup span {
//       font-size: 15px;
//       font-weight: 500;
//       color: #004544;
//     }
//     .leaflet-popup-content-wrapper { background: transparent; border: none; box-shadow: none; }
//     .leaflet-popup-content { margin: 0 }
//     .leaflet-popup-tip { display: none }
//   </style>
// </head><body>
//   <div id="map"></div>
//   <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
//   <script>
//     const persons = ${dataJson};
//     const { lat = 20.5937, lng = 78.9629 } = persons[0] || {};
//     const map = L.map('map').setView([lat, lng], 15);
//     L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(map);

//     function makeIcon(p) {
//       return L.divIcon({
//         className: '',
//         iconSize: [64, 74],
//         iconAnchor: [32, 74],
//         popupAnchor: [0, -76],
//         html:
//           '<div class="avatar-marker">' +
//             '<div class="avatar" style="background-image:url(' + (p.photo || '') + ')"></div>' +
//             '<div class="pointer"></div>' +
//           '</div>'
//       });
//     }

//     persons.forEach(p => {
//       if (!p.lat || !p.lng) return;
//       L.marker([p.lat, p.lng], { icon: makeIcon(p) })
//         .addTo(map)
//         .bindPopup('<div class="popup"><span>' + p.name + '</span></div>');
//     });
//   </script>
// </body></html>`;
// }

// /* ─────────────────────────── Styles ─────────────────────────── */
// const styles = StyleSheet.create({
//   root: { flex: 1, backgroundColor: '#fff' },
//   loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
// });
