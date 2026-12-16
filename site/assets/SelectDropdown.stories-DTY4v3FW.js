import{j as m,r as d}from"./iframe-QUvk1J-y.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-DLhp50aq.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-0BvkWOGp.js";import"./index-CxYDJD0a.js";import"./index-CQYJ0UXn.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-BzBVCkUh.js";import"./overlay-events-4IjXu9HN.js";import"./multi-search-select-6PpGEyo9.js";import"./field-presentation-C-AwVjxg.js";import"./numeric-defaults-DSEJjs7i.js";import"./command-parts-ZH1cHY7g.js";import"./slot-DfsqxI6R.js";import"./useRender-DyIZ7xFJ.js";import"./useRenderElement-CRX8oxAU.js";import"./Input-CH7ItC9S.js";import"./useIsoLayoutEffect-CZsRifZk.js";import"./useTimeout-BPPeNrDf.js";import"./useOnMount-CFgvkH7l.js";import"./useSetFieldFocused-EFQg664H.js";import"./useBaseUiId-CM5o64cH.js";import"./reason-parts-BxgCihJN.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-DI8RPoqw.js";import"./search-_eGmHS3A.js";import"./createLucideIcon-Bk1c8ymN.js";import"./popover-sYpl1z4W.js";/* empty css                 */import"./overlay-anchored-COfIi0li.js";import"./TooltipProvider-DmVhlNMV.js";import"./ReactStore-CpaCtWyb.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-ClqUzC0d.js";import"./with-selector-BYaYN9q0.js";import"./FloatingRootStore-kYGUzRHl.js";import"./useOpenChangeComplete-B3rr1_PZ.js";import"./useAnimationFrame-B9Z1ifI0.js";import"./useTransitionStatus-Ct5Q0H2F.js";import"./store-C5JzEmyp.js";import"./useValueAsRef-Cihm1ZR2.js";import"./safePolygon-twb1Jcu-.js";import"./useFocus-CN0xr-U6.js";import"./usePopupHandleStore-Dc2hHNNo.js";import"./FloatingPortalLite-CueuB1NV.js";import"./usePositioner-bxa2JPuY.js";import"./DirectionContext-aL7iqEds.js";/* empty css                            */import"./PopoverPopup-DoRGXOMn.js";import"./useButton-CClzPK5S.js";import"./useTriggerFocusGuards-br7xTSlL.js";import"./useOpenInteractionType-DfICchlw.js";import"./inertValue-DON9VXWD.js";import"./useTriggerSwitchTransition-CpG5v5YU.js";import"./useAnchoredPopupScrollLock-CyhpdFt5.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BDE7rWx0.js";import"./PreviewCardPopup-DpcIfGlb.js";import"./use-group-length-BVPz8LXr.js";import"./ProxyLoader-Cki0jvct.js";import"./useTranslation-1R_KcnfX.js";import"./Typography-CHd7kg2n.js";import"./tooltip-PUcsfmsE.js";import"./x-DdYHvl4E.js";import"./chevron-down-DDZs5xZ_.js";import"./check-8AcTvveD.js";import"./DirectionProvider-CTnPN3hX.js";import"./chevron-up-DNMTdCVz.js";import"./SelectSeparator-DZ41EiW2.js";import"./ListboxSeparator-BCnp-BnS.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BDdhqu0F.js";import"./getPseudoElementBounds-kC5WPOvR.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-CPZ7o8wj.js";import"./CompositeList-iMtwJEZ-.js";import"./useCompositeListItem-KGUwMz7S.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-MFzI2vzI.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
