export class ConnectionData {
    constructor(data) {
        this.ip = data.ip;
        this.continent = data.location.continent_code;
        this.country = data.location.country_name;
        this.city = data.location.city;
        this.lat = data.location.latitude;
        this.lng = data.location.longitude;

        this.currency = data.currency.name;
        this.isp = data.asn.organization;

        this.dstEnd = data.time_zone.dst_end.utc_time;
        this.timezone = data.time_zone.current_tz_full_name;

        this.flag = data.location.country_flag;
    }

    getAllData() {
        return [
            { label: "IP", value: this.ip },
            { label: "Continente", value: this.continent },
            { label: "País", value: this.country },
            { label: "Ciudad", value: this.city },
            { label: "Latitud", value: this.lat },
            { label: "Longitud", value: this.lng },
            { label: "Moneda", value: this.currency },
            { label: "ISP", value: this.isp },
            { label: "DST End", value: this.dstEnd },
            { label: "Zona Horaria", value: this.timezone },
            { label: "Bandera", value: this.flag, isImage: true }
        ];
    }
}