import{j as m,r as d}from"./iframe-D6k73QMm.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-0sk7uh34.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-CUv4MvBI.js";import"./index-DfV0GzNF.js";import"./index-CRaZcbcB.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-CQbg43mK.js";import"./overlay-events-XkVvRHMn.js";import"./multi-search-select-DS6xlagx.js";import"./field-presentation-CTX9Y_Zf.js";import"./numeric-defaults-BBH2NAi5.js";import"./command-parts-CyukQ-F1.js";import"./slot-CoQ8frr6.js";import"./useRender-Lj5gCJuO.js";import"./useRenderElement-DLWMr79r.js";import"./Input-C-cZMT97.js";import"./useIsoLayoutEffect-8VCqzGXI.js";import"./useTimeout-6_PgqXpK.js";import"./useOnMount-DgOuQNCk.js";import"./useSetFieldFocused-CBKneqea.js";import"./useBaseUiId-CwyRumm4.js";import"./reason-parts-DWHT1-1V.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BCK7ajwh.js";import"./search-BQsaxK_c.js";import"./createLucideIcon-52Hc16Tq.js";import"./popover-BZB5BZWV.js";/* empty css                 */import"./overlay-anchored-B_5nE3uV.js";import"./TooltipProvider-bl8ZCcll.js";import"./ReactStore-DtOnUjMs.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-B4KGj2P0.js";import"./with-selector-Df0JNg6p.js";import"./FloatingRootStore-BYoLQQJX.js";import"./useOpenChangeComplete-Fn1d6fBb.js";import"./useAnimationFrame-BfsboZNv.js";import"./useTransitionStatus-C7fwhdXF.js";import"./store-B79kwABN.js";import"./useValueAsRef-CaeD96w0.js";import"./safePolygon-C075Vuvf.js";import"./useFocus-BM4Wq0zy.js";import"./usePopupHandleStore-Bpa3Akzr.js";import"./FloatingPortalLite-mhAbl8KQ.js";import"./usePositioner-TgvubrMy.js";import"./DirectionContext-5djFap7b.js";/* empty css                            */import"./PopoverPopup-CcHaGXpn.js";import"./useButton-Bd7_r3dI.js";import"./useTriggerFocusGuards-Bw7bFX1K.js";import"./useOpenInteractionType-FeVgB573.js";import"./inertValue-CtMJa9AT.js";import"./useTriggerSwitchTransition-DLz2vs2l.js";import"./useAnchoredPopupScrollLock-Bdw3rxd9.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Ce47K-dZ.js";import"./PreviewCardPopup-CbQTPZFu.js";import"./use-group-length-qLfaEa-6.js";import"./ProxyLoader-YRmC51oM.js";import"./useTranslation-BctwZFq9.js";import"./Typography-Cw04vrgv.js";import"./tooltip-C7M3GGiz.js";import"./x-D9dUdEcc.js";import"./chevron-down-CC6gMy8C.js";import"./check-BF2et5oU.js";import"./DirectionProvider-DnRR2Avw.js";import"./chevron-up-CM5tSNuG.js";import"./SelectSeparator-DZ5e4HxL.js";import"./ListboxSeparator-BMV2BOb-.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-VIzdiTlS.js";import"./getPseudoElementBounds-Fi_98rH3.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-BVVa1uFS.js";import"./CompositeList-DneV_9l1.js";import"./useCompositeListItem-CxBtS9Xy.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-BO_hC76L.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    value: "review"
  }
}`,...i.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    value: "draft",
    disabled: true
  }
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    options: [{
      value: "draft",
      label: "Draft"
    }, {
      value: "review",
      label: "Ready for review"
    }]
  }
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    options: []
  }
}`,...s.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("combobox"));
    const menu = within(document.body);
    await expect(await menu.findByRole("option", {
      name: "Archived"
    })).toHaveAttribute("aria-disabled", "true");
    await userEvent.click(menu.getByRole("option", {
      name: /Ready for review/
    }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Selected value: review");
    await expect(canvas.getByRole("combobox")).toHaveTextContent("Ready for review");
  }
}`,...p.parameters?.docs?.source}}};const eo=["Playground","Selected","Disabled","PlainOptions","EmptyOptions","ChooseOption"];export{p as ChooseOption,a as Disabled,s as EmptyOptions,n as PlainOptions,r as Playground,i as Selected,eo as __namedExportsOrder,$e as default};
