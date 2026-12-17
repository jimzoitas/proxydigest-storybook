import{j as m,r as d}from"./iframe-CcA-K3iZ.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-AqmiC5Ok.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-CXIx6lLG.js";import"./index-DuT9heG7.js";import"./index-DwlgoKe7.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-BHiZPlE7.js";import"./overlay-events-CaVJKoKN.js";import"./multi-search-select-BSgksqJT.js";import"./field-presentation-D8hiVB5i.js";import"./numeric-defaults-C4vUe1JI.js";import"./command-parts-_Icl-fXC.js";import"./slot--cL8lele.js";import"./useRender-C4XCv22d.js";import"./useRenderElement-C62I_SIs.js";import"./Input-DHGBJyHN.js";import"./useIsoLayoutEffect-CF10qZhV.js";import"./useTimeout-BlCfipDM.js";import"./useOnMount-BGZOLqa5.js";import"./useSetFieldFocused-CSkoAB1o.js";import"./useBaseUiId-CFXOoR-P.js";import"./reason-parts-4_3bomI6.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CKhFOs2Z.js";import"./search-C8vK9Bkh.js";import"./createLucideIcon-BhiiPzRF.js";import"./popover-BYioyIkJ.js";/* empty css                 */import"./overlay-anchored-DzeqiAoM.js";import"./TooltipProvider-BgCic9LL.js";import"./ReactStore-DPG_AU6i.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-ABNbIhGU.js";import"./with-selector-DFQIZxBE.js";import"./FloatingRootStore-BmviFWkV.js";import"./useOpenChangeComplete-Cp-mhT9A.js";import"./useAnimationFrame-kSzZBx6D.js";import"./useTransitionStatus-C0--u-VL.js";import"./store-BLMwkBbw.js";import"./useValueAsRef-DMQ7HHg1.js";import"./safePolygon-_fIl-01B.js";import"./useFocus-DUrt_qF8.js";import"./usePopupHandleStore-CgeD_fzA.js";import"./FloatingPortalLite-yMqxjbTP.js";import"./usePositioner-occ3hYkP.js";import"./DirectionContext-DTgzKQjn.js";/* empty css                            */import"./PopoverPopup-Dy31pMay.js";import"./useButton-DgcuMSl5.js";import"./useTriggerFocusGuards-X6mLSGWk.js";import"./useOpenInteractionType-kywdlNVF.js";import"./inertValue-pHSPJViV.js";import"./useTriggerSwitchTransition-TcVolJxy.js";import"./useAnchoredPopupScrollLock-D1S9zRQS.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-9kkviijy.js";import"./PreviewCardPopup-BaYoLMTk.js";import"./use-group-length-T9jMpd8o.js";import"./ProxyLoader-WZLxlZUc.js";import"./useTranslation-Bfgl6sze.js";import"./Typography-CmjvWA0_.js";import"./tooltip-CANW_gsY.js";import"./x-ClnEvTxC.js";import"./chevron-down-C3P-K806.js";import"./check-BjpkNzvj.js";import"./DirectionProvider-C5K5UHHE.js";import"./chevron-up-Bcs8nu8a.js";import"./SelectSeparator-Ui86PvCb.js";import"./ListboxSeparator-CzCQ3iqE.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BXU857uv.js";import"./getPseudoElementBounds-D3hvUGow.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead--nHJbpbF.js";import"./CompositeList-DWAg5IMr.js";import"./useCompositeListItem-D56jN7p2.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-BXXTHWWB.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
