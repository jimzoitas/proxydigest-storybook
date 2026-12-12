import{j as m,r as d}from"./iframe-DdmS-fNz.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-muT2oHAy.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-CdzB7uZQ.js";import"./index-BrZxfEcW.js";import"./index-9ewbYbSk.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-x2oI9iym.js";import"./overlay-events-DWsxR_NU.js";import"./multi-search-select-DQhcIb0L.js";import"./field-presentation-DIdcWV8r.js";import"./numeric-defaults-RYMSUR0g.js";import"./command-parts-D1GD20rE.js";import"./slot-B8CyMhWz.js";import"./useRender-DRNtooV5.js";import"./useRenderElement-BMpJ4-5r.js";import"./Input-CGd9pC6t.js";import"./useIsoLayoutEffect-nsFW-ifx.js";import"./useTimeout-DwSALQWL.js";import"./useOnMount--sR7I9EZ.js";import"./useSetFieldFocused-DgdPNaW6.js";import"./useBaseUiId-B7-HydOK.js";import"./reason-parts-DEDLZVwP.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-Caa-4-pt.js";import"./search-C53QM85J.js";import"./createLucideIcon-sZc0XTcT.js";import"./popover-Btd37Hv4.js";/* empty css                 */import"./overlay-anchored-BbdRVO5o.js";import"./TooltipProvider-BWKaQqUC.js";import"./ReactStore-BjOdhpGl.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-96i-_HtU.js";import"./with-selector-DKfxw9IY.js";import"./FloatingRootStore-WyvrXHat.js";import"./useOpenChangeComplete-DnMIqHce.js";import"./useAnimationFrame-BxQCaqRs.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-rFGGVKUU.js";import"./store-C_mmBHP9.js";import"./useValueAsRef-owg3GzKX.js";import"./safePolygon-DwwnlKNs.js";import"./useFocus-BSf_NRRB.js";import"./usePopupHandleStore-Bk79M0hE.js";import"./FloatingPortalLite-BUSw-vav.js";import"./usePositioner-CktyjnpB.js";import"./DirectionContext-YCngWWIw.js";/* empty css                            */import"./PopoverPopup-yUutKHJ2.js";import"./useButton-BXd4vNVj.js";import"./useTriggerFocusGuards-CBYNRgm3.js";import"./useOpenInteractionType-DYBqTGKi.js";import"./inertValue-DkJS263h.js";import"./useTriggerSwitchTransition-CokvKyx1.js";import"./useAnchoredPopupScrollLock-vXgUsgqS.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-B7pQBrDG.js";import"./PreviewCardPopup-DdoDvMtN.js";import"./use-group-length-CbbMj1nT.js";import"./ProxyLoader-Cm-Kft-a.js";import"./useTranslation-CgFcuHSU.js";import"./Typography-D2BCxqab.js";import"./tooltip-DGqNeMzm.js";import"./x-CNr1H2PK.js";import"./chevron-down-D1wPqpVw.js";import"./check-B0cQwKHL.js";import"./DirectionProvider-MvsBrcde.js";import"./chevron-up-Bp8BDvqq.js";import"./SelectSeparator-B685dfg-.js";import"./ListboxSeparator-C2bbBN3j.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-C0KEhUbQ.js";import"./getPseudoElementBounds-CQiMFppo.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-lzq2k14D.js";import"./CompositeList-Dt3fHjc_.js";import"./useCompositeListItem-DE_lbDqt.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-D8ZKm6HE.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
