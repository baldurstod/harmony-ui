import { Color } from 'harmony-utils';
import { MyEventTarget } from 'harmony-utils';
import { Radian } from 'harmony-types';

export declare function AddAndProcessI18nElement(element: Element, descriptor: string | I18nDescriptor | null): void;

export declare function AddI18nElement(element: Element, descriptor: string | I18nDescriptor | null): void;

export declare function addRemoveClass(element: HTMLElement | undefined, clas: string, add: boolean): void;

export declare function adoptStyle(element: HTMLElement | Document | ShadowRoot, cssText: string): Promise<void>;

export declare function adoptStyleSheet(element: HTMLElement | Document | ShadowRoot, sheet: CSSStyleSheet): void;

export declare function cloneEvent(event: Event): Event;

export declare type ColorPickerEventData = {
    hex: string;
    rgba: [number, number, number, number];
};

export declare interface CompoundElement {
    parent: Element | ShadowRoot;
}

export declare interface CompoundInputElement extends CompoundElement {
    input: HTMLInputElement;
}

export declare type CreateAnchorElementOptions = CreateElementOptions & {
    href?: string;
    target?: string | '_self' | '_blank' | '_parent' | '_top' | '_unfencedTop';
};

export declare function createElement(tagName: 'a', options?: CreateAnchorElementOptions): HTMLAnchorElement;

export declare function createElement(tagName: 'button', options?: CreateElementOptions): HTMLButtonElement;

export declare function createElement(tagName: 'canvas', options?: CreateElementOptions): HTMLCanvasElement;

export declare function createElement(tagName: 'datalist', options?: CreateElementOptions): HTMLDataListElement;

export declare function createElement(tagName: 'dialog', options?: CreateElementOptions): HTMLDialogElement;

export declare function createElement(tagName: 'div', options?: CreateElementOptions): HTMLDivElement;

export declare function createElement(tagName: 'img', options?: CreateElementOptions): HTMLImageElement;

export declare function createElement(tagName: 'input', options?: CreateElementOptions): HTMLInputElement;

export declare function createElement(tagName: 'label', options?: CreateElementOptions): HTMLLabelElement;

export declare function createElement(tagName: 'optgroup', options?: CreateElementOptions): HTMLOptGroupElement;

export declare function createElement(tagName: 'option', options?: CreateElementOptions): HTMLOptionElement;

export declare function createElement(tagName: 'select', options?: CreateElementOptions): HTMLSelectElement;

export declare function createElement(tagName: 'slot', options?: CreateElementOptions): HTMLSlotElement;

export declare function createElement(tagName: 'span', options?: CreateElementOptions): HTMLSpanElement;

export declare function createElement(tagName: 'textarea', options?: CreateElementOptions): HTMLTextAreaElement;

export declare function createElement(tagName: 'harmony-2d-manipulator', options?: CreateElementOptions): HTMLHarmony2dManipulatorElement;

export declare function createElement(tagName: 'harmony-accordion', options?: CreateElementOptions): HTMLHarmonyAccordionElement;

export declare function createElement(tagName: 'harmony-circular-progress', options?: CreateElementOptions): HTMLHarmonyCircularProgressElement;

export declare function createElement(tagName: 'harmony-color-picker', options?: CreateElementOptions): HTMLHarmonyColorPickerElement;

export declare function createElement(tagName: 'harmony-copy', options?: CreateElementOptions): HTMLHarmonyCopyElement;

export declare function createElement(tagName: 'harmony-file-input', options?: CreateElementOptions): HTMLHarmonyFileInputElement;

export declare function createElement(tagName: 'harmony-filter', options?: CreateElementOptions): HTMLHarmonyFilterElement;

export declare function createElement(tagName: 'harmony-info-box', options?: CreateElementOptions): HTMLHarmonyInfoBoxElement;

export declare function createElement(tagName: 'harmony-input', options?: CreateElementOptions): HTMLHarmonyInputElement;

export declare function createElement(tagName: 'harmony-item', options?: CreateElementOptions): HTMLHarmonyItemElement;

export declare function createElement(tagName: 'harmony-label-property', options?: CreateElementOptions): HTMLHarmonyLabelPropertyElement;

export declare function createElement(tagName: 'harmony-menu', options?: CreateElementOptions): HTMLHarmonyMenuElement;

export declare function createElement(tagName: 'harmony-palette', options?: CreateElementOptions): HTMLHarmonyPaletteElement;

export declare function createElement(tagName: 'harmony-panel', options?: CreateElementOptions): HTMLHarmonyPanelElement;

export declare function createElement(tagName: 'harmony-radio', options?: CreateElementOptions): HTMLHarmonyRadioElement;

export declare function createElement(tagName: 'harmony-select', options?: CreateElementOptions): HTMLHarmonySelectElement;

export declare function createElement(tagName: 'harmony-slider', options?: CreateElementOptions): HTMLHarmonySliderElement;

export declare function createElement(tagName: 'harmony-slideshow', options?: CreateElementOptions): HTMLHarmonySlideshowElement;

export declare function createElement(tagName: 'harmony-splitter', options?: CreateElementOptions): HTMLHarmonySplitterElement;

export declare function createElement(tagName: 'harmony-switch', options?: CreateElementOptions): HTMLHarmonySwitchElement;

export declare function createElement(tagName: 'harmony-tab-group', options?: CreateElementOptions): HTMLHarmonyTabGroupElement;

export declare function createElement(tagName: 'harmony-tab', options?: CreateElementOptions): HTMLHarmonyTabElement;

export declare function createElement(tagName: 'harmony-toggle-button', options?: CreateElementOptions): HTMLHarmonyToggleButtonElement;

export declare function createElement(tagName: 'harmony-tooltip', options?: CreateElementOptions): HTMLHarmonyTooltipElement;

export declare function createElement(tagName: 'harmony-tree', options?: CreateElementOptions): HTMLHarmonyTreeElement;

export declare function createElement(tagName: string, options?: CreateElementOptions): HTMLElement;

export declare type CreateElementChildOption = Element | ShadowRoot | string | null | undefined | CompoundElement | false;

export declare function createElementNS(namespaceURI: string, tagName: string, options?: CreateElementOptions): Element;

export declare type CreateElementOptions = {
    id?: string;
    class?: string;
    /**
     * Internationalization.
     * If a string is provided, will internationalize element innerText.
     * If a descriptor is provided, the element will be internationalized according to the properties of the descriptor.
     * If a null value is provided, internationalization will be removed for this element.
     */
    i18n?: string | I18nDescriptor | null;
    parent?: Element | ShadowRoot;
    after?: Element;
    before?: Element;
    child?: CreateElementChildOption;
    childs?: CreateElementChildOption[];
    events?: Record<string, HarmonyEventListener>;
    properties?: Record<string, unknown>;
    hidden?: boolean;
    innerHTML?: string | null;
    innerText?: string | null;
    attributes?: Record<string, string>;
    slot?: string;
    htmlFor?: string;
    adoptStyle?: string;
    adoptStyles?: string[];
    adoptStyleSheet?: CSSStyleSheet;
    adoptStyleSheets?: CSSStyleSheet[];
    style?: string;
    checked?: boolean;
    disabled?: boolean;
    /**
     * Help for this element. See i18n for more details.
     */
    help?: string | I18nDescriptor | null;
    value?: string;
    elementCreated?: (element: Element, root?: ShadowRoot) => void;
    [key: string]: unknown;
    [key: `$${string}`]: HarmonyEventListener | undefined;
    [key: `@${string}`]: string;
    '$drag'?: (event: DragEvent) => void;
    '$dragstart'?: (event: DragEvent) => void;
    '$dragend'?: (event: DragEvent) => void;
    '$dragover'?: (event: DragEvent) => void;
    '$dragenter'?: (event: DragEvent) => void;
    '$dragleave'?: (event: DragEvent) => void;
    '$mousemove'?: (event: MouseEvent) => void;
    '$mousedown'?: (event: MouseEvent) => void;
    '$mouseup'?: (event: MouseEvent) => void;
    '$mouseover'?: (event: MouseEvent) => void;
    '$mouseout'?: (event: MouseEvent) => void;
    '$mouseenter'?: (event: MouseEvent) => void;
    '$mouseleave'?: (event: MouseEvent) => void;
    '$click'?: (event: PointerEvent) => void;
    '$dblclick'?: (event: MouseEvent) => void;
    '$pointermove'?: (event: PointerEvent) => void;
    '$contextmenu'?: (event: PointerEvent) => void;
    '$keyup'?: (event: KeyboardEvent) => void;
    '$keydown'?: (event: KeyboardEvent) => void;
    '$beforeinput'?: (event: InputEvent) => void;
    '$input'?: (event: InputEvent) => void;
    '$change'?: (event: Event) => void;
};

export declare type CreateElementOptionValue = null | boolean | string | I18nDescriptor | EventListenerOrEventListenerObject | [] | Record<string, string>;

export declare function createShadowRoot(tagName: string, options?: CreateElementOptions, shadowOptions?: PartialBy<ShadowRootInit, 'mode'>): ShadowRoot;

export declare function createShadowRootNS(namespaceURI: string, tagName: string, options?: CreateElementOptions, shadowOptions?: PartialBy<ShadowRootInit, 'mode'>): ShadowRoot;

export declare type CreateShadowRootOptions = {
    clonable?: boolean;
    customElementRegistry?: CustomElementRegistry;
    delegatesFocus?: boolean;
    mode: ShadowRootMode;
    serializable?: boolean;
    slotAssignment?: SlotAssignmentMode;
};

export declare function createTextInput(options: CreateTextInputOptions): CompoundInputElement;

export declare interface CreateTextInputOptions {
    label: string;
    class?: string;
    placeholder?: string;
    defaultValue?: string;
    $input?: (event: InputEvent) => void;
    $change?: (event: Event) => void;
}

export declare function defineElement(name: string, constructor: CustomElementConstructor, options?: ElementDefinitionOptions): void;

export declare function defineHarmony2dManipulator(suffix?: string): void;

export declare function defineHarmonyAccordion(suffix?: string): void;

export declare function defineHarmonyCircularProgress(suffix?: string): void;

export declare function defineHarmonyColorPicker(suffix?: string): void;

export declare function defineHarmonyCopy(suffix?: string): void;

export declare function defineHarmonyFileInput(suffix?: string): void;

export declare function defineHarmonyFilter(suffix?: string): void;

export declare function defineHarmonyInfoBox(suffix?: string): void;

export declare function defineHarmonyInput(suffix?: string): void;

export declare function defineHarmonyItem(suffix?: string): void;

export declare function defineHarmonyLabelProperty(suffix?: string): void;

export declare function defineHarmonyMenu(suffix?: string): void;

export declare function defineHarmonyPalette(suffix?: string): void;

export declare function defineHarmonyPanel(suffix?: string): void;

export declare function defineHarmonyRadio(suffix?: string): void;

export declare function defineHarmonySelect(suffix?: string): void;

export declare function defineHarmonySlider(suffix?: string): void;

export declare function defineHarmonySlideshow(suffix?: string): void;

export declare function defineHarmonySplitter(suffix?: string): void;

export declare function defineHarmonySwitch(suffix?: string): void;

export declare function defineHarmonyTab(suffix?: string): void;

export declare function defineHarmonyTabGroup(suffix?: string): void;

export declare function defineHarmonyToggleButton(suffix?: string): void;

export declare function defineHarmonyTooltip(suffix?: string): void;

export declare function defineHarmonyTree(suffix?: string): void;

export declare function display(htmlElement: HTMLElement | SVGElement | ShadowRoot | (HTMLElement | SVGElement | ShadowRoot)[] | undefined | null, visible: boolean): void;

export declare function documentStyle(cssText: string): Promise<void>;

export declare function documentStyleSync(cssText: string): void;

export declare function enableHelp(): void;

export declare function getCustomElementRegistry(): CustomElementRegistry | undefined;

declare interface HarmonyComponent {
    htmlElement: HTMLElement;
}

export declare type HarmonyEventListener = ((evt: Event) => void) | ((evt: MouseEvent) => void) | ((evt: WheelEvent) => void) | ((evt: PointerEvent) => void) | ((evt: KeyboardEvent) => void) | ((evt: InputEvent) => void) | ((evt: CustomEvent) => void) | ((evt: DragEvent) => void);

export declare type HarmonyFilter = HarmonyFilterItem[];

export declare type HarmonyFilterEvent<T> = {
    name: string;
    value: T;
};

export declare type HarmonyFilterItem = {
    /** Filter name. Must be unique among all filters */
    name: string;
    /** Filter type */
    type: HarmonyFilterType;
    /** Filter title */
    title?: string;
    /** Filter placeholder */
    placeholder?: string;
    /** Enable internationalization of title and placeholder. Default to true */
    i18n?: boolean;
    /** For range or number filters, number of allowed decimals. 0 means integer. Default to 0 */
    decimals?: number;
    /** Default filter value */
    value?: any;
    /** For list like filters, determine the options type. See HarmonyFilterListType for more details. Default value is Boolean.
     * Individual options can override this setting. */
    listType?: HarmonyFilterListType;
    /** For list like filters, list the default options */
    options?: HarmonyFilterOption[];
};

/**
 * For list like filters, determine the type of options
 */
export declare enum HarmonyFilterListType {
    /** Value can be true or false. Default option value is false */
    Boolean = 0,
    /** Value can be true, false or undefined. Default option value is undefined */
    Ternary = 1
}

export declare type HarmonyFilterOption = {
    /** Option name. Must be unique among all options of a filter */
    name: string;
    /** Option title */
    title: string;
    /** Enable internationalization of title. Default to true */
    i18n?: boolean;
    /** Optional icon */
    icon?: string;
    /** Optional color */
    color?: string;
    /** Default option value. If not provided the default value will follow the rules of HarmonyFilterListType */
    value?: boolean | undefined;
    /** Option type. See HarmonyFilterListType for more details. Defaults to the property listType of the list this option is part of. */
    optionType?: HarmonyFilterListType;
};

export declare type HarmonyFilterType = 'string' | 'number' | 'range' | 'list' | 'select' | 'custom';

export declare class HarmonyInput extends MyEventTarget implements HarmonyComponent, HasI18n {
    #private;
    readonly htmlElement: HTMLElement;
    constructor(params?: HarmonyInputParams);
    setParams(params: HarmonyInputParams): void;
    setLabel(label: string): void;
    setTitleI18n(i18n: string | I18nDescriptor | null): void;
    setDisabled(disabled: boolean): void;
    getDisabled(): boolean;
    scrollIntoView(): void;
    setInfo(info: string | I18nDescriptor | null): void;
    setWarning(info: string | I18nDescriptor | null): void;
    setError(info: string | I18nDescriptor | null): void;
    setInfoBox(info: string | I18nDescriptor | null, level?: HarmonyInputInfoLevel): void;
    getValue(): string;
    setValue(value: string): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
}

export declare type HarmonyInputEventData = {
    input: HarmonyInput;
    originalEvent?: Event;
};

export declare type HarmonyInputInfoLevel = 'info' | 'error' | 'warning';

export declare type HarmonyInputParams = {
    container?: HTMLElement;
    /** Label. */
    label?: string;
    /** Internationalized label. */
    labelI18n?: string | I18nDescriptor | null;
    /** Set the input disabled. Default to false. */
    disabled?: boolean;
    /** Set the input value. */
    value?: string;
};

export declare type HarmonyMenuItem = {
    i18n?: string;
    name?: string;
    opened?: boolean;
    selected?: boolean;
    disabled?: boolean;
    submenu?: HarmonyMenuItems;
    cmd?: string;
    f?: (userData: any) => void | Promise<void>;
};

export declare type HarmonyMenuItems = HarmonyMenuItemsArray | HarmonyMenuItemsDict;

export declare type HarmonyMenuItemsArray = HarmonyMenuItem[];

export declare type HarmonyMenuItemsDict = Record<string, HarmonyMenuItem | null>;

export declare type HarmonyPaletteSelectEventData = {
    hex: string;
};

export declare class HarmonyPanel implements HarmonyComponent, HasI18n {
    #private;
    readonly htmlElement: HTMLDivElement;
    readonly isHarmonyPanel: true;
    isMovable: boolean;
    customPanelId: number;
    constructor(params?: HarmonyPanelParams);
    setParams(params: HarmonyPanelParams): void;
    getHtml(): HTMLElement;
    getHeader(): HTMLElement;
    getContent(): HTMLElement;
    append(...nodes: (Node | string | HarmonyComponent)[]): void;
    prepend(...nodes: (Node | string | HarmonyComponent)[]): void;
    static set highlitPanel(panel: HTMLElement);
    setLayout(layout?: HarmonyPanelLayout): void;
    getLayout(): HarmonyPanelLayout | undefined;
    setSize(size: number): void;
    getSize(): number;
    setCollapsible(collapsible: boolean): void;
    setCollapsed(collapsed: boolean): void;
    displayHeader(visible: boolean): void;
    headerVisible(): boolean;
    collapse(): void;
    expand(): void;
    setTitle(title: string): void;
    setTitleI18n(i18n: string | I18nDescriptor | null): void;
    adoptStyleSheet(styleSheet: CSSStyleSheet): void;
    setFloating(width?: number | undefined, height?: number | undefined): void;
    setDocked(parentPanel: HarmonyPanel): void;
    activate(): void;
    open(): void;
    close(): void;
    setParent(parent: HarmonyPanel | null): void;
}

export declare type HarmonyPanelLayout = 'row' | 'column' | 'tabs';

export declare type HarmonyPanelParams = {
    /** Define if this panel can be collapsed. Default to true. */
    collapsible?: boolean;
    /** Create this panel collapsed. Default to false. */
    collapsed?: boolean;
    /** Create this panel floating. Default to false. */
    floating?: boolean;
    /** For floating panels, width in % of the window width */
    width?: number;
    /** For floating panels, height in % of the window height */
    height?: number;
    /** Define if this panel can be closed by user. Default to false. */
    closable?: boolean;
    /** Create this panel closed. Only for floating panels. Default to false. */
    closed?: boolean;
    /** Can this panel be moved. Default to false. */
    movable?: boolean;
    /** Can this panel be a drop target for other panels. Default to false. */
    dropTarget?: boolean;
    /** Panel layout. Default to row. */
    layout?: HarmonyPanelLayout;
    /** Panel title. */
    title?: string;
    /** Internationalized Panel title. */
    titleI18n?: string | I18nDescriptor | null;
    /** Panel size. */
    size?: number;
    /** Add a custom style sheet to the panel. */
    adoptStyleSheet?: CSSStyleSheet;
    /** Add custom style sheets to the panel. */
    adoptStyleSheets?: CSSStyleSheet[];
    /** Add a custom style sheet to the panel. */
    adoptStyle?: string;
    /** Add custom style sheets to the panel. */
    adoptStyles?: string[];
    /** Tab index for the content panel. */
    tabIndex?: string;
};

export declare type HarmonySlideshowOptions = {
    autoPlay?: boolean;
    autoPlayDelay?: number;
    smoothScroll?: boolean;
    smoothScrollTransitionTime?: number;
    images?: string[];
    class?: string;
    id?: string;
};

export declare type HarmonySwitchChange = {
    /** State of the switch. Is undefined if switch is ternary and in undefined state */
    state: boolean | undefined;
    /** @deprecated use state instead */
    value: boolean | undefined;
};

export declare class HarmonyTab extends MyEventTarget implements HarmonyComponent, HasI18n {
    #private;
    readonly htmlElement: HTMLDivElement;
    content?: HTMLElement;
    panel?: HarmonyPanel;
    constructor(params?: HarmonyTabParams);
    setParams(params: HarmonyTabParams): void;
    setTitle(title: string): void;
    setTitleI18n(i18n: string | I18nDescriptor | null): void;
    setDisabled(disabled: boolean): void;
    getDisabled(): boolean;
    activate(): void;
    close(): boolean;
    setActive(active: boolean): void;
    isActive(): boolean;
    isClosed(): boolean;
    scrollIntoView(): void;
    setClosable(closable: boolean): void;
    setGroup(group?: HarmonyTabGroup): void;
}

export declare type HarmonyTabEventData = {
    tab: HarmonyTab;
    originalEvent?: Event;
};

export declare class HarmonyTabGroup implements HarmonyComponent {
    #private;
    readonly htmlElement: HTMLDivElement;
    constructor(params?: HarmonyTabGroupParams);
    setParams(params: HarmonyTabGroupParams): void;
    append(...tabs: HarmonyTab[]): void;
    prepend(...tabs: HarmonyTab[]): void;
    addTab(tab: HarmonyTab): void;
    getTabs(): Set<HarmonyTab>;
    activateTab(tab: HarmonyTab): void;
    closeTab(tab: HarmonyTab): void;
    closeAllTabs(): void;
    clear(): void;
}

export declare type HarmonyTabGroupParams = {
    /** Add a custom style sheet to the panel. */
    adoptStyleSheet?: CSSStyleSheet;
    /** Add custom style sheets to the panel. */
    adoptStyleSheets?: CSSStyleSheet[];
    /** Add a custom style sheet to the panel. */
    adoptStyle?: string;
    /** Add custom style sheets to the panel. */
    adoptStyles?: string[];
};

export declare type HarmonyTabParams = {
    /** Tab title. */
    title?: string;
    /** Internationalized Tab title. */
    titleI18n?: string | I18nDescriptor | null;
    /** Set the tab disabled. Default to false. */
    disabled?: boolean;
    /** Set the tab closable. Default to false. */
    closable?: boolean;
    /** Set the tab draggable. Default to false. */
    draggable?: boolean;
    /** Set the tab content. Content will be automatically show / hidden depending on the tab state. */
    content?: HTMLElement;
    /** The HarmonyPanel this tab is linked to. */
    panel?: HarmonyPanel;
};

export declare class HarmonyTree extends MyEventTarget implements HarmonyComponent {
    #private;
    readonly htmlElement: HTMLDivElement;
    adoptStyle(css: string): void;
    setRoot(root?: TreeItem | null): void;
    isExpanded(item: TreeItem): boolean;
    expandItem(item: TreeItem): void;
    collapseItem(item: TreeItem): void;
    refreshItem(item: TreeItem): void;
    showItem(item: TreeItem): void;
    hideItem(item: TreeItem): void;
    selectItem(item: TreeItem | null, scrollIntoView?: boolean): void;
    addAction(name: string, img: HTMLElement | string, tooltip?: string): void;
    refreshActions(item: TreeItem): void;
    setFilter(filter?: TreeItemFilter): void;
}

declare interface HasI18n {
    setTitleI18n(i18n: string | I18nDescriptor | null): void;
}

export declare class Help {
    #private;
    static addElement(element: HTMLElement, i18n: string | I18nDescriptor): void;
}

export declare function hide(htmlElement: HTMLElement | SVGElement | ShadowRoot | (HTMLElement | SVGElement | ShadowRoot)[] | undefined | null): void;

export declare class HTMLHarmony2dManipulatorElement extends HTMLElement {
    #private;
    constructor();
    getTopLeft(): v2;
    getTopRight(): v2;
    getBottomLeft(): v2;
    getBottomRight(): v2;
    getCorner(i: ManipulatorCorner): v2;
    set(values: {
        rotation?: number;
        left?: number;
        top?: number;
        width?: number;
        height?: number;
    }): void;
    setMode(values: {
        rotation?: boolean;
        translation?: ManipulatorDirection;
        resize?: ManipulatorDirection;
        resizeOrigin?: ManipulatorResizeOrigin;
        scale?: ManipulatorDirection;
    }): void;
    setMinWidth(minWidth: number): void;
    setMinHeight(minHeight: number): void;
    connectedCallback(): void;
    attributeChangedCallback(name: string, oldValue: string, newValue: string): void;
    static get observedAttributes(): string[];
    private convertToUnit;
    isDragging(): boolean;
    setRotation(rotation: Radian): void;
}

export declare class HTMLHarmonyAccordionElement extends HTMLElement {
    #private;
    constructor();
    connectedCallback(): void;
    createItem(header: HTMLElement, content: HTMLElement): HTMLElement;
    clear(): void;
    expand(id: string): void;
    expandAll(): void;
    collapse(id: string): void;
    collapseAll(): void;
    set disabled(disabled: boolean);
    get disabled(): boolean;
    attributeChangedCallback(name: string, oldValue: string, newValue: string): void;
    static get observedAttributes(): string[];
}

export declare class HTMLHarmonyCircularProgressElement extends HTMLHarmonyElement {
    #private;
    protected createElement(): void;
    setProgress(progress: number): void;
    protected onAttributeChanged(name: string, oldValue: string, newValue: string): void;
    static get observedAttributes(): string[];
}

export declare class HTMLHarmonyColorPickerElement extends HTMLElement {
    #private;
    constructor();
    connectedCallback(): void;
    adoptStyleSheet(styleSheet: CSSStyleSheet): void;
    getColor(): Color;
    setHex(hex: string): void;
    setRgba(rgba: [number, number, number, number]): void;
}

export declare class HTMLHarmonyCopyElement extends HTMLElement {
    #private;
    constructor();
    connectedCallback(): void;
}

declare class HTMLHarmonyElement extends HTMLElement {
    protected initialized: boolean;
    protected initElement(): void;
    protected createElement(): void;
    connectedCallback(): void;
    attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null): void;
    protected onAttributeChanged(name: string, oldValue: string | null, newValue: string | null): void;
    static get observedAttributes(): string[];
}

export declare class HTMLHarmonyFileInputElement extends HTMLElement {
    #private;
    constructor();
    get files(): FileList | null;
    set accept(accept: string);
    get accept(): string;
    setMultiple(multiple: boolean): void;
    adoptStyleSheet(styleSheet: CSSStyleSheet): void;
    attributeChangedCallback(name: string, oldValue: string, newValue: string): void;
    static get observedAttributes(): string[];
}

export declare class HTMLHarmonyFilterElement extends HTMLHarmonyElement {
    #private;
    protected createElement(): void;
    addItem(item: HTMLElement): void;
    clearFilter(): void;
    addFilters(filters: HarmonyFilterItem[]): void;
    addFilter(filter: HarmonyFilterItem): void;
}

export declare class HTMLHarmonyInfoBoxElement extends HTMLElement {
    #private;
    constructor();
    connectedCallback(): void;
    append(...nodes: (Node | string)[]): void;
    prepend(...nodes: (Node | string)[]): void;
    attributeChangedCallback(name: string, oldValue: string, newValue: string): void;
    static get observedAttributes(): string[];
}

export declare enum HTMLHarmonyInfoBoxElementType {
    Ok = "ok",
    Warning = "warning",
    Error = "error"
}

export declare class HTMLHarmonyInputElement extends HTMLElement implements HasI18n {
    #private;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
    get value(): string;
    set value(value: string);
    get disabled(): boolean;
    set disabled(value: boolean);
    setInfo(info: string | I18nDescriptor | null): void;
    setWarning(warning: string | I18nDescriptor | null): void;
    setError(error: string | I18nDescriptor | null): void;
    setInfoBox(info: string | I18nDescriptor | null, level?: HarmonyInputInfoLevel): void;
    setTitleI18n(i18n: string | I18nDescriptor | null): void;
    attributeChangedCallback(name: string, oldValue: string, newValue: string): void;
    static get observedAttributes(): string[];
}

export declare class HTMLHarmonyItemElement extends HTMLElement {
    #private;
    constructor();
    getHeader(): HTMLSlotElement;
    getContent(): HTMLSlotElement;
    getId(): string;
    attributeChangedCallback(name: string, oldValue: string, newValue: string): void;
    static get observedAttributes(): string[];
}

export declare class HTMLHarmonyLabelPropertyElement extends HTMLElement {
    #private;
    constructor();
    set label(label: string);
    set property(property: string);
    connectedCallback(): void;
}

export declare class HTMLHarmonyMenuElement extends HTMLElement {
    #private;
    constructor();
    show(items: HarmonyMenuItems, userData?: unknown): void;
    showContextual(items: HarmonyMenuItems, clientX: number, clientY: number, userData?: unknown): void;
    setContextual(contextual: boolean): void;
    close(): void;
    connectedCallback(): void;
    addItem(item: HarmonyMenuItem | null, userData: unknown): HTMLElement;
}

export declare class HTMLHarmonyPaletteElement extends HTMLElement {
    #private;
    constructor();
    connectedCallback(): void;
    adoptStyleSheet(styleSheet: CSSStyleSheet): void;
    clearColors(): void;
    addColor(color: string | number[]): PaletteColor | null;
    selectColor(color: string | number[], selected?: boolean): void;
    toggleColor(color: string | number[]): void;
    attributeChangedCallback(name: string, oldValue: string, newValue: string): void;
    static get observedAttributes(): string[];
}

export declare class HTMLHarmonyPanelElement extends HTMLElement implements HasI18n {
    #private;
    customPanelId: number;
    constructor();
    connectedCallback(): void;
    append(...nodes: (Node | string)[]): void;
    prepend(...nodes: (Node | string)[]): void;
    get innerHTML(): string;
    set innerHTML(innerHTML: string);
    attributeChangedCallback(name: string, oldValue: string, newValue: string): void;
    static get observedAttributes(): string[];
    static set highlitPanel(panel: HTMLElement);
    set direction(direction: string);
    get direction(): string;
    set size(size: number);
    get size(): number;
    set isMovable(isMovable: boolean);
    set collapsible(collapsible: boolean);
    set collapsed(collapsed: boolean);
    set hasHeader(hasHeader: boolean);
    get hasHeader(): boolean;
    collapse(): void;
    expand(): void;
    setTitle(title: string): void;
    setTitleI18n(i18n: string | I18nDescriptor | null): void;
    static get nextId(): string;
    adoptStyleSheet(styleSheet: CSSStyleSheet): void;
    setFloating(): void;
    setDocked(): void;
}

export declare class HTMLHarmonyRadioElement extends HTMLElement {
    #private;
    constructor();
    connectedCallback(): void;
    select(value: string, select?: boolean): void;
    isSelected(value: string): string | false;
    set disabled(disabled: boolean);
    get disabled(): boolean;
    clear(): void;
    attributeChangedCallback(name: string, oldValue: string, newValue: string): void;
    static get observedAttributes(): string[];
}

export declare class HTMLHarmonySelectElement extends HTMLElement {
    #private;
    constructor();
    connectedCallback(): void;
    attributeChangedCallback(name: string, oldValue: string, newValue: string): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject): void;
    addOption(value: string, text?: string): void;
    addOptions(values: Map<string, string>): void;
    setOptions(values: Map<string, string>): void;
    removeOption(value: string): void;
    removeAllOptions(): void;
    select(value: string): void;
    selectFirst(): void;
    unselect(value: string): void;
    unselectAll(): void;
    static get observedAttributes(): string[];
}

export declare class HTMLHarmonySliderElement extends HTMLHarmonyElement {
    #private;
    protected createElement(): void;
    get value(): number | [number, number];
    isRange(): boolean;
    setValue(value: number | number[]): void;
    protected onAttributeChanged(name: string, oldValue: string | null, newValue: string | null): void;
    static get observedAttributes(): string[];
}

export declare class HTMLHarmonySlideshowElement extends HTMLElement {
    #private;
    constructor(options: HarmonySlideshowOptions);
    previousImage(): void;
    nextImage(): void;
    setImage(imageId: number): void;
    connectedCallback(): void;
    disconnectedCallback(): void;
    addImage(htmlImage: HTMLImageElement): void;
    removeAllImages(): void;
    refresh(): void;
    set active(htmlImage: HTMLImageElement | undefined);
    set dynamic(dynamic: boolean);
    setAutoPlay(autoPlay: boolean): void;
    play(autoPlay?: boolean): void;
    onResized(): void;
    checkImagesSize(): void;
    checkImageSize(htmlImage: HTMLImageElement, rect?: DOMRect): void;
    attributeChangedCallback(name: string, oldValue: string, newValue: string): void;
    static get observedAttributes(): string[];
}

export declare class HTMLHarmonySplitterElement extends HTMLElement {
    #private;
    constructor();
    connectedCallback(): void;
    setOrientation(orientation: string): void;
    attributeChangedCallback(name: string, oldValue: string, newValue: string): void;
    static get observedAttributes(): string[];
}

export declare class HTMLHarmonySwitchElement extends HTMLHarmonyElement {
    #private;
    protected createElement(): void;
    set disabled(disabled: boolean);
    get disabled(): boolean;
    set state(state: boolean | undefined);
    get state(): boolean | undefined;
    set checked(checked: boolean | undefined);
    get checked(): boolean | undefined;
    set ternary(ternary: boolean);
    get ternary(): boolean;
    toggle(): void;
    protected onAttributeChanged(name: string, oldValue: string, newValue: string): void;
    static get observedAttributes(): string[];
}

export declare class HTMLHarmonyTabElement extends HTMLElement {
    #private;
    constructor();
    get htmlHeader(): HTMLElement;
    getGroup(): HTMLHarmonyTabGroupElement | undefined;
    connectedCallback(): void;
    attributeChangedCallback(name: string, oldValue: string, newValue: string): void;
    set disabled(disabled: boolean);
    get disabled(): boolean;
    activate(): void;
    close(): boolean;
    setActive(active: boolean): void;
    isActive(): boolean;
    isClosed(): boolean;
    scrollIntoView(): void;
    static get observedAttributes(): string[];
}

export declare class HTMLHarmonyTabGroupElement extends HTMLElement {
    #private;
    constructor();
    connectedCallback(): void;
    adoptStyleSheet(styleSheet: CSSStyleSheet): void;
    addTab(tab: HTMLHarmonyTabElement): void;
    getTabs(): Set<HTMLHarmonyTabElement>;
    /**
     * @deprecated use activateTab() instead
     */
    set active(tab: HTMLHarmonyTabElement);
    activateTab(tab: HTMLHarmonyTabElement): void;
    closeTab(tab: HTMLHarmonyTabElement): void;
    closeAllTabs(): void;
    clear(): void;
}

export declare class HTMLHarmonyToggleButtonElement extends HTMLElement {
    #private;
    constructor();
    set disabled(disabled: boolean);
    get disabled(): boolean;
    connectedCallback(): void;
    attributeChangedCallback(name: string, oldValue: string, newValue: string): void;
    get state(): boolean;
    set state(state: boolean);
    adoptStyleSheet(styleSheet: CSSStyleSheet): void;
    static get observedAttributes(): string[];
}

export declare class HTMLHarmonyTooltipElement extends HTMLElement {
    #private;
    constructor();
    attributeChangedCallback(name: string, oldValue: string, newValue: string): void;
    static get observedAttributes(): string[];
}

export declare class HTMLHarmonyTreeElement extends HTMLHarmonyElement {
    #private;
    protected createElement(): void;
    adoptStyle(css: string): void;
    setRoot(root?: TreeItem | null): void;
    expandItem(item: TreeItem): void;
    collapseItem(item: TreeItem): void;
    showItem(item: TreeItem): void;
    hideItem(item: TreeItem): void;
    selectItem(item: TreeItem | null, scrollIntoView?: boolean): void;
    addAction(name: string, img: HTMLElement | string, tooltip?: string): void;
    refreshActions(item: TreeItem): void;
    setFilter(filter?: TreeItemFilter): void;
}

export declare class I18n {
    #private;
    static start(): void;
    static setOptions(options: {
        translations: I18nTranslation[];
    }): void;
    /**
     * Add a translation
     * @param translation The tranaslation to add
     * @param overwrite If an existing translation for the same language and the same string, should we keep or overwrite that string
     */
    static addTranslation(translation: I18nTranslation, overwrite?: boolean): void;
    static observeElement(element: HTMLElement | ShadowRoot): void;
    static i18n(): void;
    static updateElement(htmlElement: Element | ShadowRoot): void;
    static updateElement2(element: Element): void;
    /**
     * @deprecated use setLang() instead
     */
    static set lang(lang: string);
    static setLang(lang: string): void;
    static setDefaultLang(defaultLang: string): void;
    static addEventListener(type: string, callback: EventListenerOrEventListenerObject | null, options?: AddEventListenerOptions | boolean): void;
    static getString(s: string): string;
    static formatString(s: string, values: Record<string, I18nValue>): string;
    static formatHTMLElement(s: string, values: Record<string, I18nValue | HTMLElement>): HTMLSpanElement;
    /**
     * @deprecated use getAuthors() instead
     */
    static get authors(): void;
    static getAuthors(): string[];
    static setValue(element: HTMLElement | undefined, name: string, value: I18nValue): void;
}

export declare type I18nDescriptor = {
    /** Internationalize property innerHTML. */
    innerHTML?: string | null;
    /** Internationalize property innerText. */
    innerText?: string | null;
    /** Internationalize property placeholder. */
    placeholder?: string | null;
    /** Internationalize property title. */
    title?: string | null;
    /** Internationalize property label. */
    label?: string | null;
    /** A set of values for i18n strings containing ${varname} tags. */
    values?: Record<string, I18nValue>;
};

export declare const I18nElements: Map<Element, I18nDescriptor>;

export declare enum I18nEvents {
    LangChanged = "langchanged",
    TranslationsUpdated = "translationsupdated",
    Any = "*"
}

export declare type I18nTranslation = {
    lang: string;
    authors?: string[];
    strings: Record<string, string>;
};

export declare type I18nValue = string | number | boolean | null | undefined;

export declare function isVisible(htmlElement: HTMLElement | SVGElement | ShadowRoot | undefined | null): boolean;

export declare type ItemActionEventData = {
    item: TreeItem;
    action: string;
};

export declare type ItemClickEventData = {
    item: TreeItem;
};

export declare type LangChangedEvent = {
    detail: {
        oldLang: string;
        newLang: string;
    };
};

export declare enum ManipulatorCorner {
    None = -1,
    TopLeft = 0,
    TopRight = 1,
    BottomLeft = 2,
    BottomRight = 3
}

export declare enum ManipulatorDirection {
    All = "all",
    X = "x",
    Y = "y",
    None = "none"
}

export declare enum ManipulatorResizeOrigin {
    OppositeCorner = 0,
    Center = 1
}

export declare enum ManipulatorSide {
    None = -1,
    Top = 0,
    Bottom = 1,
    Left = 2,
    Right = 3
}

export declare type ManipulatorUpdatedEventData = {
    type: ManipulatorUpdatedEventType;
    position: v2;
    width: number;
    height: number;
    rotation: number;
    topLeft: v2;
    topRight: v2;
    bottomLeft: v2;
    bottomRight: v2;
};

export declare enum ManipulatorUpdatedEventType {
    Position = "position",
    Size = "size",
    Rotation = "rotation"
}

export declare type PaletteColor = {
    r: number;
    g: number;
    b: number;
    h: string;
};

export declare type PanelCoord = {
    type: 'px' | '%';
    value: number;
};

export declare type PanelRect = {
    x: PanelCoord;
    y: PanelCoord;
    width: PanelCoord;
    height: PanelCoord;
};

declare type PartialBy<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

/**
 * Wrapper around window.prompt(), but the message is an i18n key.
 * @param messageI18n The i18n key of text to display to the user.
 * @param defaultValue A string containing the default value displayed in the text input field.
 * @returns A string containing the text entered by the user, or null.
 */
export declare function promptI18n(messageI18n: string, defaultValue?: string): string | null;

export declare type RadioChangedEventData = {
    value: string;
    state: boolean;
};

export declare function shadowRootStyle(shadowRoot: Document | ShadowRoot, cssText: string): Promise<void>;

export declare function shadowRootStyleSync(shadowRoot: Document | ShadowRoot, cssText: string): void;

export declare function show(htmlElement: HTMLElement | SVGElement | ShadowRoot | (HTMLElement | SVGElement | ShadowRoot)[] | undefined | null): void;

export declare function styleInject(css: string): void;

export declare const svgNamespace = "http://www.w3.org/2000/svg";

export declare type TabEventData = {
    tab: HTMLHarmonyTabElement;
    originalEvent?: Event;
};

export declare function toggle(htmlElement: HTMLElement | SVGElement | ShadowRoot | undefined | null): void;

export declare type TreeAction = {
    name: string;
    element?: HTMLElement;
    innerHTML?: string;
    tooltip?: string;
};

export declare type TreeContextMenuEventData = {
    item?: TreeItem;
    buildContextMenu: (menu: HarmonyMenuItems) => void;
};

export declare class TreeItem {
    #private;
    name: string;
    icon?: string;
    kind: TreeItemKind;
    parent?: TreeItem;
    childs: Set<TreeItem>;
    actions: Set<string>;
    userData?: unknown;
    constructor(name: string, options?: TreeItemOptions);
    addChild(child: TreeItem): void;
    getPath(separator?: string): string;
    getLevel(): number;
    addAction(action: string): void;
    addActions(actions: string[]): void;
    removeAction(action: string): void;
    static createFromPathList(paths: Set<string> | Map<string, unknown>, options?: {
        pathSeparator?: string;
        rootUserData?: unknown;
        userData?: unknown;
        rootName?: string;
    }): TreeItem;
    walk(filter?: TreeItemFilter): Generator<TreeItem, void, unknown>;
}

export declare type TreeItemElement = {
    element: HTMLElement;
    header: HTMLElement;
    actions: HTMLElement;
};

export declare type TreeItemFilter = {
    name?: string;
    kind?: TreeItemKind;
    kinds?: TreeItemKind[];
    /** User provided function that return true to keep the item or false to reject it. */
    customFilter?: (item: TreeItem) => boolean;
    extensions?: Map<string, boolean | undefined>;
};

export declare enum TreeItemKind {
    Root = "root",
    Directory = "directory",
    File = "file",
    Item = "item"
}

export declare type TreeItemOptions = {
    icon?: string;
    kind?: TreeItemKind;
    parent?: TreeItem;
    childs?: TreeItem[];
    userData?: unknown;
};

export declare function txtToSVGImageElement(svgContent: string): SVGImageElement | null;

export declare function updateElement(element: HTMLElement | undefined, options: CreateElementOptions): HTMLElement | undefined;

export declare function updateShadowRoot(shadowRoot: ShadowRoot | undefined, options: CreateElementOptions): ShadowRoot | undefined;

declare type v2 = {
    x: number;
    y: number;
};

export declare const visible: typeof isVisible;

export { }
