import{j as m,r as d}from"./iframe-BQpxr49o.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-DJcpjyqG.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-y9sxep2f.js";import"./index-GPjCnkd9.js";import"./index-BUIe47ws.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-Q_zuwrSq.js";import"./overlay-events-BTUDw4SH.js";import"./multi-search-select-DC7js1AI.js";import"./field-presentation-R5TsXAIo.js";import"./numeric-defaults-RYMSUR0g.js";import"./command-parts-Dc-DFPkN.js";import"./slot-CtSD9xVU.js";import"./useRender-DaK0umcY.js";import"./useRenderElement-CR1FRuun.js";import"./Input-DVPP17ON.js";import"./useIsoLayoutEffect-DbnHXNhx.js";import"./useTimeout-DOKH_fmL.js";import"./useOnMount-BEHiY3pJ.js";import"./useSetFieldFocused-RfECY3Pq.js";import"./useBaseUiId-DtZt8nCm.js";import"./reason-parts-Cuv2eeAY.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BkoXI2aI.js";import"./search-_ryklFHH.js";import"./createLucideIcon-D7Q7P5ft.js";import"./popover-Dpf3MbGP.js";/* empty css                 */import"./overlay-anchored-SoBgcUtU.js";import"./TooltipProvider-dNzwWWEL.js";import"./ReactStore-pqVe6fJ4.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DwXbNdlV.js";import"./with-selector-ZcYRoM16.js";import"./FloatingRootStore-7GC8ioL4.js";import"./useOpenChangeComplete-BbNaFqvI.js";import"./useAnimationFrame-Bwn8G4cP.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DMV_xxWb.js";import"./store-D7jAM58Q.js";import"./useValueAsRef-BZac4THa.js";import"./safePolygon-BJbU7VUA.js";import"./useFocus-B1-PGAh5.js";import"./usePopupHandleStore-B6npFnHp.js";import"./FloatingPortalLite-HSRcWfo0.js";import"./usePositioner-CTD_pN-c.js";import"./DirectionContext-C53xaM4t.js";/* empty css                            */import"./PopoverPopup-Beros-av.js";import"./useButton-BrlNOgvD.js";import"./useTriggerFocusGuards-D8SVheUS.js";import"./useOpenInteractionType-DCTEEIi8.js";import"./inertValue-Dtp3_eQD.js";import"./useTriggerSwitchTransition-C64HU9qf.js";import"./useAnchoredPopupScrollLock-DlkwL_EQ.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Mr0kmOPe.js";import"./PreviewCardPopup-gmjJQsE_.js";import"./use-group-length-CEsSwCjs.js";import"./ProxyLoader-CYb2nIJm.js";import"./useTranslation-2aI_4D4F.js";import"./Typography-BRmoqElf.js";import"./tooltip-DI_ONk_Y.js";import"./x-C-uTeSVD.js";import"./chevron-down-HaoehwcV.js";import"./check-C8kuf57x.js";import"./DirectionProvider-BZbD9VZ6.js";import"./chevron-up-DpnJ-QwP.js";import"./SelectSeparator-4UrDqVp4.js";import"./ListboxSeparator-Hwp8cpvo.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-Co9AQ_W0.js";import"./getPseudoElementBounds-DPYRb2jg.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-BJ-71TAo.js";import"./CompositeList-DB3xtgkU.js";import"./useCompositeListItem-B2Ac4bbM.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-CohdpYm_.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
