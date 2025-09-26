import { MyDisplay } from "./core/myDisplay";
import { Tween } from "./core/tween";
import { Util } from "./libs/util";


export class Contents extends MyDisplay {

  private _range: HTMLInputElement;

  constructor(opt:any) {
    super(opt)
    this._range = this.el.querySelector('.js-range') as HTMLInputElement
  }


  protected _update(): void {
    super._update();

    const val = this._range.valueAsNumber

    Tween.set(this._range, {
      filter: `blur(${Util.map(val, 40, 100, 0, 50)}px)`
    })

  }


  protected _resize(): void {
    super._resize();
  }
}