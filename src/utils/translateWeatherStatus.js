export const translateWeatherStatus = (status, selectedLanguage) => {
        const translations = {
            'солнечно': {
                'ru': 'солнечно',
                'en': 'Sunny',
                'zh': '晴朗'
            },
            'облачно': {
                'ru': 'облачно',
                'en': 'Cloudy',
                'zh': '多云'
            },
            'мелкий дождь': {
                'ru': 'мелкий дождь',
                'en': 'Light Rain',
                'zh': '小雨'
            },
            'дождливо': {
                'ru': 'дождливо',
                'en': 'Rainy',
                'zh': '有雨'
            },
            'снег': {
                'ru': 'снег',
                'en': 'Snowy',
                'zh': '下雪'
            },
            'гроза': {
                'ru': 'гроза',
                'en': 'Thunderstorm',
                'zh': '雷暴'
            },
            'туман': {
                'ru': 'туман',
                'en': 'Foggy',
                'zh': '有雾'
            },
        };
        return translations[status]?.[selectedLanguage] || status;
    };
