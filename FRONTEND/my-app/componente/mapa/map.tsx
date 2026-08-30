"use client";

import { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";

type Props = {
  endereco: string;
};

type Localizacao = {
  lat: number;
  lon: number;
  nome: string;
};

// Corrige o ícone padrão do Leaflet
const icone = L.icon({
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",

  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

function CentralizarMapa({
  localizacao,
}: {
  localizacao: Localizacao | null;
}) {
  const mapa = useMap();

  useEffect(() => {
    if (!localizacao) return;

    mapa.flyTo(
      [localizacao.lat, localizacao.lon],
      16,
      {
        duration: 1.5,
      }
    );
  }, [localizacao, mapa]);

  return null;
}

export default function Mapa({ endereco }: Props) {
  const [localizacao, setLocalizacao] =
    useState<Localizacao | null>(null);

  const [carregando, setCarregando] =
    useState(false);

  useEffect(() => {
    if (!endereco) {
      setLocalizacao(null);
      return;
    }

    async function buscarEndereco() {
      try {
        setCarregando(true);

        const url =
          "https://nominatim.openstreetmap.org/search" +
          `?format=json&limit=1&q=${encodeURIComponent(
            endereco
          )}`;

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error("Erro na API");
        }

        const data = await response.json();

        console.log("Resultado:", data);

        if (data.length === 0) {
          setLocalizacao(null);
          return;
        }

        setLocalizacao({
          lat: Number(data[0].lat),
          lon: Number(data[0].lon),
          nome: data[0].display_name,
        });
      } catch (error) {
        console.error(
          "Erro ao localizar endereço:",
          error
        );

        setLocalizacao(null);
      } finally {
        setCarregando(false);
      }
    }

    buscarEndereco();
  }, [endereco]);

  return (
    <div style={{ width: "100%" }}>
      {carregando && (
        <p>Localizando endereço...</p>
      )}

      <MapContainer
        center={[-10.9472, -37.0731]}
        zoom={13}
        scrollWheelZoom={true}
        style={{
           width: "100%",
          height: "500px",
        }}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <CentralizarMapa
          localizacao={localizacao}
        />

        {localizacao && (
          <Marker
            position={[
              localizacao.lat,
              localizacao.lon,
            ]}
            icon={icone}
          >
            <Popup>
              <strong>Endereço</strong>
              <br />
              {localizacao.nome}
            </Popup>
          </Marker>
        )}
      </MapContainer>
    </div>
  );
}
