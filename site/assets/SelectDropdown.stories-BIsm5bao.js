import{j as m,r as d}from"./iframe-6aJQYJQo.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-Dc-Z4vky.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-CbmL45hj.js";import"./index-BA9BZhRu.js";import"./index-C-S8KWs4.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-DAh54Jji.js";import"./overlay-events-CcaDVlGI.js";import"./multi-search-select-DAl4Gor4.js";import"./field-presentation-19Ai8SRP.js";import"./numeric-defaults-sbxQajHi.js";import"./command-parts-DyFcbHty.js";import"./slot-aMkFYSnS.js";import"./useRender-DliBtbqm.js";import"./useRenderElement-D7et4dL4.js";import"./Input-DKyjsUJH.js";import"./useIsoLayoutEffect-C6PZb8P5.js";import"./useTimeout-B5lX-Yg8.js";import"./useOnMount-DDC98N_5.js";import"./useSetFieldFocused-CMJhTheE.js";import"./useBaseUiId-DPksKcA3.js";import"./reason-parts-BhGAxPkM.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-DHlkswCE.js";import"./search-CRFUc-y-.js";import"./createLucideIcon-CQ1q-0TN.js";import"./popover-CL0GyXVW.js";/* empty css                 */import"./overlay-anchored-BOyXTrbY.js";import"./TooltipProvider-B1V-ZB4z.js";import"./ReactStore-B2UhPhl0.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DZENkl8T.js";import"./with-selector-BBzbTPyh.js";import"./FloatingRootStore-si7KNqLd.js";import"./useOpenChangeComplete-CdjPkcCj.js";import"./useAnimationFrame-irYD2pR_.js";import"./useTransitionStatus-jtUCUGUd.js";import"./store-Cx75Au8_.js";import"./useValueAsRef-DDHfkRFG.js";import"./safePolygon-DQXZAMnf.js";import"./useFocus-BCGfL4dg.js";import"./usePopupHandleStore-BOLiAcdV.js";import"./FloatingPortalLite-BBW5V3zU.js";import"./usePositioner-BjDsCLNo.js";import"./DirectionContext-Dc_f6m_M.js";/* empty css                            */import"./PopoverPopup-DF1c07pt.js";import"./useButton-Bmx4PVjf.js";import"./useTriggerFocusGuards-ChZSF4DZ.js";import"./useOpenInteractionType-CO5m0zza.js";import"./inertValue-DqTmWVuO.js";import"./useTriggerSwitchTransition-tphvh3BZ.js";import"./useAnchoredPopupScrollLock-DrWMgmnv.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-D7b2Td1H.js";import"./PreviewCardPopup-C_IzyAml.js";import"./use-group-length-ZeNJhO60.js";import"./ProxyLoader-DDdb0yqU.js";import"./useTranslation-BHxeYogv.js";import"./Typography-D9kxSaFl.js";import"./tooltip-KNLn6s82.js";import"./x--26pp938.js";import"./chevron-down-Bmto9riO.js";import"./check-DME-va1N.js";import"./DirectionProvider-CN1EGkEI.js";import"./chevron-up-CIZoFxSM.js";import"./SelectSeparator-BEVxznjZ.js";import"./ListboxSeparator-y2tFSbRl.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-C0eeEUcc.js";import"./getPseudoElementBounds-vIy0OGGm.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-CFc1GX20.js";import"./CompositeList-BlohWO_d.js";import"./useCompositeListItem-BiOEV5D9.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-BrXIhmQS.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
