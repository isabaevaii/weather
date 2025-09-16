export default function getTime(dt, type) {
    const milsec = dt * 1000;
    const date = new Date(milsec);
    const min = date.getMinutes() <10 ? '0' + date.getMinutes() : date.getMinutes()
    const result = type == 'hours' ? date.getHours() : 
                type == 'min' ? min :
                type == 'weekday' ? date.toLocaleDateString('ru-RU', {weekday: 'short'}) : 
                type == 'month' ? date.toLocaleDateString('ru-RU', {month: 'short'}) :
                type == 'day' ? date.toLocaleDateString('ru-RU', {day: 'numeric'}) : ''
    return result
}