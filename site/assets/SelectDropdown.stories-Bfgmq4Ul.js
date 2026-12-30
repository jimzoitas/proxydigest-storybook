import{j as m,r as d}from"./iframe-XxF9dt-U.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-DRdKL8ua.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-DviAQZqf.js";import"./index-DQFL-ofj.js";import"./index-i0oDW5Fb.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-CsZ6P6WT.js";import"./overlay-events-C_44Td5C.js";import"./multi-search-select-BH-W4u1L.js";import"./field-presentation-CHheANS8.js";import"./numeric-defaults-Da8AK_45.js";import"./command-parts-z5ZWTjAN.js";import"./slot-DKQtt2E_.js";import"./useRender-ICZryJYN.js";import"./useRenderElement-BpZaHMlo.js";import"./Input-zOZuIat8.js";import"./useIsoLayoutEffect-C9hI8q6D.js";import"./useTimeout-S7T4Hso9.js";import"./useOnMount-CNC2t8lt.js";import"./useSetFieldFocused-DVWvwep3.js";import"./useBaseUiId-e8JRI_Ie.js";import"./reason-parts-DHLvyp9G.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CyWjYTC8.js";import"./search-Cjt-ysEb.js";import"./createLucideIcon-CJOPoxbb.js";import"./popover-CZLbryM-.js";/* empty css                 */import"./overlay-anchored-BqfAEK1B.js";import"./TooltipProvider-B1lIUkjQ.js";import"./ReactStore-CCeoLRuS.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Cg7VvDri.js";import"./with-selector-BIhIWiBv.js";import"./FloatingRootStore-C2nwFtV8.js";import"./useOpenChangeComplete-Bntxk6g_.js";import"./useAnimationFrame-BXLZTBJy.js";import"./useTransitionStatus-DjaGd8wN.js";import"./store-CgkvZq98.js";import"./useValueAsRef-B4eak_Um.js";import"./safePolygon-UlnLhuIe.js";import"./useFocus-5VJ3CM5K.js";import"./usePopupHandleStore-WGC7qMO_.js";import"./FloatingPortalLite-CQrLonvi.js";import"./usePositioner-Cuq9Ihmb.js";import"./DirectionContext-CZz6ZfO6.js";/* empty css                            */import"./PopoverPopup-BDHEaeuH.js";import"./useButton-eDY9yGZj.js";import"./useTriggerFocusGuards-DnljF4S0.js";import"./useOpenInteractionType-Cp0ay4zm.js";import"./inertValue-DuLESTUs.js";import"./useTriggerSwitchTransition-D_ztf55-.js";import"./useAnchoredPopupScrollLock-DwLcaka1.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DopDBvSZ.js";import"./PreviewCardPopup-wW91fo1C.js";import"./use-group-length-Cenc7U-o.js";import"./ProxyLoader-DyvLkDLh.js";import"./useTranslation-DBzLyPgf.js";import"./Typography-lAINialD.js";import"./tooltip-Cz69ZgL2.js";import"./x-BIlvRRgG.js";import"./chevron-down-Cwr1Uyn3.js";import"./check-DvMuDxo_.js";import"./DirectionProvider-DA1YohxW.js";import"./chevron-up-CoWLes52.js";import"./SelectSeparator-BmmZ_TVJ.js";import"./ListboxSeparator-hHfVaLhC.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-D73q1_Pk.js";import"./getPseudoElementBounds-DzrotrMJ.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-ByXTXaDm.js";import"./CompositeList-J8kb8GgO.js";import"./useCompositeListItem-CkWfwYrN.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-5BtVjCrc.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
