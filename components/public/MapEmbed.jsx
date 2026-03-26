export default function MapEmbed() {
  return (
    <div id="map" className="bg-white">
      <iframe
        title="Stayhome office location"
        src="https://www.google.com/maps?q=198+West+21th+Street,+New+York,+NY+10016&z=14&output=embed"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </div>
  );
}
