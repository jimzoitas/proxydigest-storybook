import{j as m,r as d}from"./iframe-BPeajDLF.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-B2_ZyuLf.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-iIs5QFVq.js";import"./index-CD7VrWgK.js";import"./index-DuvcFJ_V.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-BZbsgavX.js";import"./overlay-events-BPgvZCUn.js";import"./multi-search-select-CgrA_383.js";import"./field-presentation-DslYEaJv.js";import"./numeric-defaults-BpAJhb5R.js";import"./command-parts-BjE1AGRT.js";import"./slot-Dwg1s8vz.js";import"./useRender-fAgiKdFq.js";import"./useRenderElement-D7Hz2IRQ.js";import"./Input-Uukp5jKj.js";import"./useIsoLayoutEffect-DgIeVCz7.js";import"./useTimeout-1N53RFpS.js";import"./useOnMount-BJMNwSX5.js";import"./useLabelableId-CTjl-fkh.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-BfLjVErn.js";import"./reason-parts-duFsaxk3.js";import"./useValueChanged-BYZon5JU.js";import"./search-B08OtWdM.js";import"./createLucideIcon-CYtyuvSx.js";import"./popover-CVkIRntL.js";/* empty css                 */import"./overlay-anchored-9ZarZm2z.js";import"./TooltipProvider-Dle0k0A_.js";import"./ReactStore-BCN7IvD0.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-iqALJC9V.js";import"./with-selector-BVNEvIi4.js";import"./FloatingRootStore-D0xu3179.js";import"./useOpenChangeComplete-C2mRIGpK.js";import"./useAnimationFrame--53RfyRP.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BB3V8fNI.js";import"./store-BQJGcbXi.js";import"./useValueAsRef-GF1bH2Yx.js";import"./safePolygon-C4_pyVsx.js";import"./useFocus-Bk7ZxzqV.js";import"./usePopupHandleStore-NRkMwCFw.js";import"./FloatingPortalLite-DnZjr2my.js";import"./usePositioner-BnfYURNs.js";import"./DirectionContext-CbveLoDu.js";/* empty css                            */import"./PopoverPopup-YFO1e-sZ.js";import"./useButton-CskMvgoJ.js";import"./useTriggerFocusGuards-BkWIhZef.js";import"./useOpenInteractionType-eh_fdkT1.js";import"./inertValue-B6DEv2Aa.js";import"./useTriggerSwitchTransition-DBuVu8O_.js";import"./useAnchoredPopupScrollLock-DRiBcorH.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-KXf-Q7SB.js";import"./PreviewCardPopup-CcuBfvyj.js";import"./use-group-length-_dguMu89.js";import"./ProxyLoader-CIGrSH4V.js";import"./useTranslation-CEtTCaPf.js";import"./Typography-C_Gsa9FR.js";import"./tooltip-DckIoRgs.js";import"./x-cpB0CoeQ.js";import"./chevron-down-yg6KthW3.js";import"./check-yZpLvehf.js";import"./DirectionProvider-C3xdl8p3.js";import"./chevron-up-Ch4Sdl4E.js";import"./SelectSeparator-BefuvboJ.js";import"./ListboxSeparator-BrfwKjeL.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-Bfizce93.js";import"./getPseudoElementBounds-LF_xcdx7.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-CA53AC6b.js";import"./CompositeList-Cf9ihhyj.js";import"./useCompositeListItem-CmOLvwx4.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-CFKcJt2Q.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...n.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    options: []
  }
}`,...p.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source}}};const oo=["Playground","Selected","Disabled","PlainOptions","EmptyOptions","ChooseOption"];export{s as ChooseOption,a as Disabled,p as EmptyOptions,n as PlainOptions,r as Playground,i as Selected,oo as __namedExportsOrder,eo as default};
