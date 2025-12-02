import '../../styles/AppealWidget.css'

function AppealWidget({widgetImgPath, widgetLabel, widgetText, style}) {
    return (
        <div style={style} className='dynamic-widget'>
            <img className='dynamic-widget-image' src={widgetImgPath} />
            <div className='dynamic-widget-label'>{widgetLabel}</div>
            <div className='dynamic-widget-text'>{widgetText}</div>
        </div>
    );
}

export default AppealWidget
