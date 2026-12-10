import{j as m,r as d}from"./iframe-BhKa0GNu.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-c3_gOdux.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-DjoAWu9o.js";import"./index-C_3Wkv_i.js";import"./index-CcSskDXK.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-BZQvHMl5.js";import"./overlay-events-BrflWSSd.js";import"./multi-search-select--dDMhmul.js";import"./field-presentation-a1sHe1b6.js";import"./numeric-defaults-CmUSL4q5.js";import"./command-parts-BYhaLOLs.js";import"./slot-DyRs1ZqT.js";import"./useRender-Chyj5-Zg.js";import"./useRenderElement-5fdFf-l4.js";import"./Input-DAuCxE6R.js";import"./useIsoLayoutEffect-DvAeRvgl.js";import"./useTimeout-B3EjDRAO.js";import"./useOnMount-D93ZSx1R.js";import"./useLabelableId-D6i3XZx9.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-B7Zp4TeC.js";import"./reason-parts-Bz69Grpi.js";import"./useValueChanged-B-hL8IzN.js";import"./search-DYoDT7UP.js";import"./createLucideIcon-BwX9JT-m.js";import"./popover-DbqafuKP.js";/* empty css                 */import"./overlay-anchored-qXnlpAbX.js";import"./TooltipProvider-D0wq_3jc.js";import"./ReactStore-CvHCnpj9.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-C9FsSXtY.js";import"./with-selector-D76mLH9U.js";import"./FloatingRootStore-DVe5wp24.js";import"./useOpenChangeComplete-kuUdN9_i.js";import"./useAnimationFrame-DV8Kk6ex.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CCL0Hog4.js";import"./store-bwDXshci.js";import"./useValueAsRef-bi8NAT9g.js";import"./safePolygon-CI3AlAMh.js";import"./useFocus-BzZKnyfm.js";import"./usePopupHandleStore-CMLcGYGM.js";import"./FloatingPortalLite-DYJBHt_4.js";import"./usePositioner-B8huDF1S.js";import"./DirectionContext-C78ilktf.js";/* empty css                            */import"./PopoverPopup-Db_cX5ib.js";import"./useButton-DZ6D0Hct.js";import"./useTriggerFocusGuards-I49Xb1d5.js";import"./useOpenInteractionType-C-5wci9n.js";import"./inertValue-yPW4rS82.js";import"./useTriggerSwitchTransition-DPVWoFH5.js";import"./useAnchoredPopupScrollLock-Csf58eBv.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CeNmQ-Iq.js";import"./PreviewCardPopup-D_xPwHWe.js";import"./use-group-length-DlMqwaOj.js";import"./ProxyLoader-B9VPyLZA.js";import"./useTranslation-ClvjTTwI.js";import"./Typography-Depn2gGK.js";import"./tooltip-CLJs9ydg.js";import"./x-Cw9JGsau.js";import"./chevron-down-Ch0-EW4g.js";import"./check-Dhc74TfD.js";import"./DirectionProvider-BN2WO0a_.js";import"./chevron-up-BZadXRHy.js";import"./SelectSeparator-DEvnbo7G.js";import"./ListboxSeparator-2TlmVSW0.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-C8_DKq76.js";import"./getPseudoElementBounds-D-7FyfSy.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-BRJuX0zg.js";import"./CompositeList-D2CI37_2.js";import"./useCompositeListItem-Cyra49Vd.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-CiPKR5Kb.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
