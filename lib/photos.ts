/**
 * Photographs of the stops on the route.
 *
 * Every file is a photograph of the place it is used for: each was picked from
 * Wikimedia Commons by searching around that stop's own coordinates, so the
 * picture was taken within a few kilometres of the pin, not borrowed from a
 * generic Himalayan gallery. All are Creative Commons licensed and each is
 * credited under its photograph and listed in full at the end of the stops
 * section.
 *
 * Images live in /public/photos at 1,200 px wide (1,600 for Leh) so the page
 * does not ship the multi-megabyte originals.
 */

export interface StopPhoto {
  src: string;
  width: number;
  height: number;
  blurDataURL: string;
  alt: string;
  /** Short title for the credits list. */
  title: string;
  author: string;
  license: string;
  licenseUrl: string;
  /** The Commons file page, where the original and its full record live. */
  source: string;
}

export const stopPhotos: Record<string, StopPhoto> = {
  "sissu": {
    src: "/photos/sissu.jpg",
    width: 1200,
    height: 800,
    blurDataURL:
      "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAANABQDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAgMA/8QAIxAAAgIBAwMFAAAAAAAAAAAAAQIAAxESISIEE2EUMUFRwf/EABUBAQEAAAAAAAAAAAAAAAAAAAMC/8QAGxEAAQQDAAAAAAAAAAAAAAAAAAECAxIREyH/2gAMAwEAAhEDEQA/AJIanbGoIfMVhpqI5qwP0YO1UDyQMfMo612YzUmPcbDaKksmOhUYSPU1WHUwWv4CqSPwzR+krDMCiHBxkrNJ2qJQ/9k=",
    alt: "The lake at Sissu, with snow-covered peaks and autumn trees on the far bank",
    title: "Sissu Lake, Lahaul",
    author: "UnpetitproleX",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Sissu_Lake,_Lahaul,_Himachal_Pradesh,_India.jpg",
  },
  "keylong": {
    src: "/photos/keylong.jpg",
    width: 1200,
    height: 750,
    blurDataURL:
      "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEASABIAAD/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAANABQDASIAAhEBAxEB/8QAGAAAAgMAAAAAAAAAAAAAAAAAAAQDBQb/xAAhEAACAgEEAgMAAAAAAAAAAAABAgMRAAQSITEFcRNBUv/EABUBAQEAAAAAAAAAAAAAAAAAAAIB/8QAGREAAgMBAAAAAAAAAAAAAAAAAAIBEhMD/9oADAMBAAIRAxEAPwBgeQgm0zJIzsCKKlqOJnR21RH5Aeq7xTYAoUVyLv7GRMjwE7JWHrjGnaoGSxajRIoqWeKJvyx5wzNzSuJSCQfYwx7MTOD/2Q==",
    alt: "The Bhaga valley at Keylong: fields and the village on the hillside, snow peaks behind",
    title: "Keylong from the west",
    author: "Timothy A. Gonsalves",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Keylong_West_Lahaul_Himachal_Oct22_A7C_03375crop.jpg",
  },
  "jispa": {
    src: "/photos/jispa.jpg",
    width: 1200,
    height: 806,
    blurDataURL:
      "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAANABQDASIAAhEBAxEB/8QAFwABAQEBAAAAAAAAAAAAAAAAAAQCA//EACIQAQACAQMDBQAAAAAAAAAAAAECAwAREiEEIjETMkFRof/EABYBAQEBAAAAAAAAAAAAAAAAAAABAv/EABcRAQEBAQAAAAAAAAAAAAAAAAABERL/2gAMAwEAAhEDEQA/AFFsqzcoH3lh1UZiaEk86JkVdNkrZQL0ic+0XKvTpJTNj2eXXl/Mztgy3Q157X5JcOM5VyZ7tvaDpzzjL3TH/9k=",
    alt: "Jispa village on the right bank of the Bhaga, seen from across the valley",
    title: "Jispa village from Gemur",
    author: "Timothy A. Gonsalves",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Jispa_Village_View_Gemur_Lahaul_Oct22_A7C_03384.jpg",
  },
  "darcha": {
    src: "/photos/darcha.jpg",
    width: 1200,
    height: 800,
    blurDataURL:
      "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAANABQDASIAAhEBAxEB/8QAFwABAQEBAAAAAAAAAAAAAAAAAwABBP/EAB4QAAICAgMBAQAAAAAAAAAAAAECABEDIQQxQRJh/8QAFwEAAwEAAAAAAAAAAAAAAAAAAAECA//EABYRAQEBAAAAAAAAAAAAAAAAAAABEf/aAAwDAQACEQMRAD8AVMeP5tTRvYEV3pqa29HtRcXGBoqwU34omrw8dEgAVrruYyLASpO9H9NSnYvFStalHlGv/9k=",
    alt: "Darcha village on the hillside above the meeting of the Jankar and the Bhaga",
    title: "Darcha village",
    author: "Timothy A. Gonsalves",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Darcha_Village_Lahaul_Oct20_D72_18308.jpg",
  },
  "zingzingbar": {
    src: "/photos/zingzingbar.jpg",
    width: 1200,
    height: 795,
    blurDataURL:
      "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAZABkAAD/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAANABQDAREAAhEBAxEB/8QAGAAAAgMAAAAAAAAAAAAAAAAAAAQDBQb/xAAjEAACAgEDAwUAAAAAAAAAAAABAgMRAAQFQQYSMSFRcZHB/8QAFwEAAwEAAAAAAAAAAAAAAAAAAAEDAv/EABsRAAMAAgMAAAAAAAAAAAAAAAABESExAgMS/9oADAMBAAIRAxEAPwA0fUuthKGdFmj5oUx/Mq4zOUXa73t+qiJMpiNX2yDt+vfFxqB5M5qt6InYQxyOnDEVeXfclpGPAjLIylmBIAHoB4GQpWDoiUqGsih44xweiEhQaq/k4gbp/9k=",
    alt: "Motorcycles and a tea tent at Zingzingbar, high ridges behind",
    title: "Camping and tea house at Zingzingbar",
    author: "Shubhamoy",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    source: "https://commons.wikimedia.org/wiki/File:View_of_Zingzingbar.jpg",
  },
  "baralacha": {
    src: "/photos/baralacha.jpg",
    width: 1200,
    height: 800,
    blurDataURL:
      "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAANABQDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAQB/8QAIRAAAgIBBAIDAAAAAAAAAAAAAQIDEQAEITFhEhMyobH/xAAVAQEBAAAAAAAAAAAAAAAAAAABA//EABgRAAMBAQAAAAAAAAAAAAAAAAACE1EU/9oADAMBAAIRAxEAPwBDpIZ1AUqjj5B2o5p0kS7GWOujebDUpDVTE7nnKpEVCo8VJPWW6GJQQhlhgiIDNRIvcV+4yg631MyCCE0eSCSfvGF30Yph/9k=",
    alt: "The road at Baralacha La heading on towards Leh, snow lying across the pass",
    title: "Baralacha La towards Leh",
    author: "Timothy A. Gonsalves",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Baralacha_La_towards_Leh_Jul19_D72_10848.jpg",
  },
  "sarchu": {
    src: "/photos/sarchu.jpg",
    width: 1200,
    height: 651,
    blurDataURL:
      "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAALABQDASIAAhEBAxEB/8QAFwAAAwEAAAAAAAAAAAAAAAAAAAMEBf/EACAQAQACAQQCAwAAAAAAAAAAAAECAwAEESFREhMiMZH/xAAVAQEBAAAAAAAAAAAAAAAAAAACA//EAB8RAAIBAgcAAAAAAAAAAAAAAAABAwJxEhMUQVGh4f/aAAwDAQACEQMRAD8ArNJRIWqFTHpNzJrNNTTzdKqs+zx+S5i++1tItkttu8ZaqKvOLU1q4HFQ7Dp6iokkYidrthiISWPK/uGTzpeR4IVt16f/2Q==",
    alt: "A row of orange tent camps at Sarchu under a wide blue sky",
    title: "Tent camps in Sarchu",
    author: "Oindrilabhol",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Tent_camps_in_Sarchu.jpg",
  },
  "pang": {
    src: "/photos/pang.jpg",
    width: 1200,
    height: 803,
    blurDataURL:
      "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEASABIAAD/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAANABQDASIAAhEBAxEB/8QAGQAAAgMBAAAAAAAAAAAAAAAAAAUBAgME/8QAIhAAAQQBBAIDAAAAAAAAAAAAAQACAxEEBRIhIhMxQXGR/8QAFQEBAQAAAAAAAAAAAAAAAAAAAQD/xAAXEQEBAQEAAAAAAAAAAAAAAAAAEgFB/9oADAMBAAIRAxEAPwDOCHT8YueMYT7uKeQQ36UyHE3d9PYAfZFWl2M3yOIJcK+QV1yHrtrhN70Tiz5sG6bp7AKQl0jacRf6hFqX/9k=",
    alt: "The road crossing the bare plateau at Pang, cloud stacked over the far ridges",
    title: "A road to the clouds, near Pang",
    author: "Ashoosaini2002",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    source: "https://commons.wikimedia.org/wiki/File:A_road_to_the_clouds.jpg",
  },
  "tanglang-la": {
    src: "/photos/tanglang-la.jpg",
    width: 1200,
    height: 800,
    blurDataURL:
      "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAANABQDASIAAhEBAxEB/8QAGQAAAgMBAAAAAAAAAAAAAAAAAAMCBAUG/8QAIhAAAgIBBAEFAAAAAAAAAAAAAQIDEQAEEiExFCJBUWGB/8QAFgEBAQEAAAAAAAAAAAAAAAAAAQAC/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEQMSMf/aAAwDAQACEQMRAD8At6gwEiQNV+knbQqshp54QpEIbeoNsB2uJkQySkb2BXn5B/MyZtXMsrISpoUOOB37XmnklwNUdB58TckMT9DDFQHfBGzhWYqLO3vDK2NH/9k=",
    alt: "A chorten draped in prayer flags at the top of Tanglang La",
    title: "Prayer flags at Tanglang La",
    author: "Lianguanlun",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Prayer_flags_at_Tanglang_La,_Ladakh.jpg",
  },
  "leh": {
    src: "/photos/leh.jpg",
    width: 1600,
    height: 1068,
    blurDataURL:
      "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAANABQDASIAAhEBAxEB/8QAFwABAQEBAAAAAAAAAAAAAAAAAwACBP/EACEQAAIBBAICAwAAAAAAAAAAAAECAwAEESEiMRJRQYHR/8QAFQEBAQAAAAAAAAAAAAAAAAAAAQL/xAAXEQADAQAAAAAAAAAAAAAAAAAAARES/9oADAMBAAIRAxEAPwB4HljA5uutciKZ7+4CamY/ea4re2Xw0Tg9A/FbeCOPhg77xgVFZcQb3krOSZG79n9qoywUABF69CqnTDKP/9k=",
    alt: "Rooftops of Leh old town below the palace ridge",
    title: "Homes below Leh Palace",
    author: "Chris Hunkeler",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
    source: "https://commons.wikimedia.org/wiki/File:Homes_Below_Leh_Palace_(48976059307).jpg",
  },
};

/** Stops that have a photograph, in route order. */
export const photographedStops = Object.keys(stopPhotos);
