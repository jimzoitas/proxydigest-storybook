import{j as m,r as d}from"./iframe-D-7bNzFQ.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-BBr0ScAB.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-B0Kr70Rb.js";import"./index-Q_wDmxOh.js";import"./index-BTfDaife.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-CgM-QRVZ.js";import"./overlay-events-DCTMJg9w.js";import"./multi-search-select-CQ1ULL-C.js";import"./field-presentation-DyoDyHwY.js";import"./numeric-defaults-BBH2NAi5.js";import"./command-parts-C1osRHLO.js";import"./slot-DzFPblhH.js";import"./useRender-84WCNqX4.js";import"./useRenderElement-DZvVul5M.js";import"./Input-C0WlD6gr.js";import"./useIsoLayoutEffect-B-YYriIZ.js";import"./useTimeout-AFqO6kWS.js";import"./useOnMount-CX_fv4g4.js";import"./useSetFieldFocused-CnC3aJjz.js";import"./useBaseUiId-wX45ayG6.js";import"./reason-parts-CEISLJPp.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-Du7fnKRv.js";import"./search-BBhorvtW.js";import"./createLucideIcon-DlZ9xp8i.js";import"./popover-DQ0tLNAE.js";/* empty css                 */import"./overlay-anchored-oHcua7hA.js";import"./TooltipProvider-DLRnNgFH.js";import"./ReactStore-Bk2TYOsI.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DC3BF6aX.js";import"./with-selector-BiZI3JDW.js";import"./FloatingRootStore-CNGz27Ui.js";import"./useOpenChangeComplete-B-hid6yJ.js";import"./useAnimationFrame-i1sXnJGl.js";import"./useTransitionStatus-DQ4zB358.js";import"./store-hl5H9Bky.js";import"./useValueAsRef-C1TJ-IiA.js";import"./safePolygon-Dlgv2jT5.js";import"./useFocus-Bz8EPw-T.js";import"./usePopupHandleStore-eGZD_b0j.js";import"./FloatingPortalLite-B2JLTiCe.js";import"./usePositioner-BWW0UJjz.js";import"./DirectionContext-DFGte4C7.js";/* empty css                            */import"./PopoverPopup-PTZWcY2T.js";import"./useButton-CynFp1VN.js";import"./useTriggerFocusGuards-MsqbTLne.js";import"./useOpenInteractionType-CvXfC-z3.js";import"./inertValue-B00rISMg.js";import"./useTriggerSwitchTransition-CfX6FYg5.js";import"./useAnchoredPopupScrollLock-B9fcsi8O.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-P6XQA03i.js";import"./PreviewCardPopup-DNmMdJjz.js";import"./use-group-length-BLrlSJls.js";import"./ProxyLoader-DoYkxjwH.js";import"./useTranslation-D2RWrjjX.js";import"./Typography-BRIuvpd0.js";import"./tooltip-CHMNnLOy.js";import"./x-DOz2VtnZ.js";import"./chevron-down-D9742F15.js";import"./check-DbvuT-UL.js";import"./DirectionProvider-oVZD9y33.js";import"./chevron-up-DKppPjjv.js";import"./SelectSeparator-BSDqy1yU.js";import"./ListboxSeparator-JghT9aen.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-Ch_Vi2IA.js";import"./getPseudoElementBounds-BoL1t4o1.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-WVZwGIIF.js";import"./CompositeList-D_IcZqc_.js";import"./useCompositeListItem-DLzv6xEB.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-Dg08Qx04.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
