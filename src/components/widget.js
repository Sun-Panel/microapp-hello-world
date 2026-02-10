
import { SunPanelWidgetElement, VERSION } from '@sun-panel/micro-app';
import { html, css } from 'lit';
import { getAssetPath } from '../utils/assetPath.js';

console.log("apiVersion", VERSION)

export class Widget extends SunPanelWidgetElement {
  static properties = {
    name: { type: String },
  };

  /**
   * 组件初始化完成后调用
   * @returns {void}
   */
  onInitialized() {
    this.name = "World"
    this.handleChangeName()
  }

  /**
   * customText 配置变化时的回调函数
   * @param {string} newValue - 新值
   * @param {string} oldValue - 旧值
   */
  handleCustomTextChanged(newValue, oldValue) {
    console.log('[Widget] customText 配置变化:', { oldValue, newValue });

    // 如果是自定义文本模式，更新 name
    if (this.spCtx?.widgetInfo?.config?.textOption === "custom") {
      this.name = newValue || "World";
    }
  }

  getAssetPath(relativePath) {
    console.log('[getAssetPath] Called with:', { relativePath, staticPath: this.spCtx.staticPath });
    return getAssetPath(relativePath, this.spCtx.staticPath);
  }

  handleChangeName() {
    if (this.spCtx?.widgetInfo?.config?.textOption === "custom") {
      this.name = this.spCtx.widgetInfo.config?.customText;
      return
    }
    this.name = this.name === "World" ? "Sun-Panel" : "World"
  }

  /**
   * 小部件信息变化时的回调函数
   * @param {WidgetInfo} newWidgetInfo - 新的小部件信息
   * @param {WidgetInfo} oldWidgetInfo - 旧的小部件信息
   */
  onWidgetInfoChanged(newWidgetInfo, oldWidgetInfo) {
    console.log('[Widget] 小部件信息变化:', { newWidgetInfo, oldWidgetInfo });
    if (newWidgetInfo?.config?.textOption === "custom") {
      this.name = this.spCtx.widgetInfo.config?.customText;
    }else{
      this.name = "World"
    }

    // this.handleChangeName()
    this.requestUpdate();
  }


  // ===================
  // 各个尺寸的局部渲染方法
  // ===================

  render1x1() {
    return html`
        <div class="greeting" style="font-size: 20px;margin: 5px;">
          Hello !
        </div>
    `;
  }

  render1x2() {
    return html`
        <div class="greeting" style="font-size: 20px;">
          Hello, <span class="name" @click=${this.handleChangeName}>${this.name} </span> !
        </div>
    `;
  }

  render2x1() {
    return html`
        <div class="greeting" style="margin: 5px;font-size: 20px;">
          Hello, <span class="name" @click=${this.handleChangeName}>${this.name} </span> !
        </div>
    `;
  }

  render2x2() {
    return html`
         <div class="greeting" style="font-size: 20px;">Hello, <span class="name" @click=${this.handleChangeName}>${this.name} </span> !</div>
    `;
  }

  render2x4() {
    return html`
        <div class="greeting" style="font-size: 30px;">Hello, <span class="name" @click=${this.handleChangeName}>${this.name} </span> !</div>
    `;
  }

  render1xfull() {
    return this.render2x4();
  }


  render() {
    const showLogo = this.spCtx?.widgetInfo?.config?.showLogo ?? true;
    return html`
      <div class="container" style="background: ${(this.spCtx.widgetInfo.config.useSystemBgColor) ? 'transparent' : ((this.spCtx && this.spCtx.darkMode) ? '#181818' : 'white')}">
        ${showLogo ? html`
        <div class="background-image">
           <img src=${this.getAssetPath('/sun-panel-logo.png')} />
        </div>` : ''}
        ${this.spCtx.gridSize === "1x1" ? this.render1x1() : ''}
        ${this.spCtx.gridSize === "1x2" ? this.render1x2() : ''}
        ${this.spCtx.gridSize === "2x1" ? this.render2x1() : ''}
        ${this.spCtx.gridSize === "2x2" ? this.render2x2() : ''}
        ${this.spCtx.gridSize === "2x4" ? this.render2x4() : ''}
        ${this.spCtx.gridSize === "1xfull" ? this.render1xfull() : ''}
      </div>
    `;
  }


  // 定义样式
  static styles = css`
    .greeting {
      font-weight: bold; 
      color: #1890ff;
      z-index: 1;
    }
    
    .container {
      font-family: Arial, sans-serif; 
      height: 100%;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
    }

    .background-image {
      position: absolute;
      /* top: 20px;
      left: 20px; */
      /* width: 120px;  具体的宽度设定值 */
      height: 60%; /* 保持宽高比 */
      right: 10px;
      top: 10px;
      pointer-events: none;
      /* z-index: -1; */
      transform: rotate(-15deg); /* 添加旋转角度 */
      opacity: 0.5; /* 添加透明度设置 */
      filter: blur(5px); /* 添加模糊效果 */
    }
    
    .background-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .name {
      cursor: pointer;
      font-weight: bold; 
      background: linear-gradient(45deg, #1890ff, #00c4ff, #00ff87);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      margin: 20px 0;
    }
  `;
}


