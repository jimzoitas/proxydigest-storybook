import{j as m,r as d}from"./iframe-D5_-_7b-.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-C34sYez1.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-pTz9Qj6y.js";import"./index-j_raf0my.js";import"./index-Cg44na39.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-CePUMDm1.js";import"./overlay-events-vfO38btz.js";import"./multi-search-select-B6xNN_jO.js";import"./field-presentation-CA7gg4Ey.js";import"./numeric-defaults-ob1_9KxY.js";import"./command-parts-CfXtA78r.js";import"./slot-Dql3YBFn.js";import"./useRender-BjZLshrO.js";import"./useRenderElement-DizQH-lk.js";import"./Input-ChhkNYQe.js";import"./useIsoLayoutEffect-DW-Qtnzg.js";import"./useTimeout-CtmQKy2y.js";import"./useOnMount-BiORA3HB.js";import"./useSetFieldFocused-Bq5qke83.js";import"./useBaseUiId-CAAr7KqR.js";import"./reason-parts-BcpASX9V.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-Bi4jDh3J.js";import"./search-BMIVLY2c.js";import"./createLucideIcon-DnJSehmv.js";import"./popover-BjSDArMr.js";/* empty css                 */import"./overlay-anchored-BOaodx3O.js";import"./TooltipProvider-CjncBO0w.js";import"./ReactStore-BDTZwqMU.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-fRw4DeQi.js";import"./with-selector-DLC24Vbx.js";import"./FloatingRootStore-DOIRT6zv.js";import"./useOpenChangeComplete-B-z6Gomc.js";import"./useAnimationFrame-CAmTLbA9.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Cz3AhB68.js";import"./store-B9dN9T5m.js";import"./useValueAsRef-BPmmDdZL.js";import"./safePolygon-BDDBi4Sz.js";import"./useFocus-BUeUSxEy.js";import"./usePopupHandleStore-DBihsyNl.js";import"./FloatingPortalLite-BBTWPUQP.js";import"./usePositioner-Cr8c7bYn.js";import"./DirectionContext-BYwSUOap.js";/* empty css                            */import"./PopoverPopup-BemlRi5S.js";import"./useButton-N2ogYsly.js";import"./useTriggerFocusGuards-Lbowv5wb.js";import"./useOpenInteractionType-DchFalSb.js";import"./inertValue-DswLe6_6.js";import"./useTriggerSwitchTransition-DLVWkHe0.js";import"./useAnchoredPopupScrollLock-CAwcmW03.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-UiahR-x0.js";import"./PreviewCardPopup-Dd_UA0gO.js";import"./use-group-length-BjgmojyH.js";import"./ProxyLoader-CDOWbPrO.js";import"./useTranslation-Cf8GsIiW.js";import"./Typography-BZ6DRdDM.js";import"./tooltip-DwXiU88b.js";import"./x-cXOneqUd.js";import"./chevron-down-CxM88dz6.js";import"./check-Bfa3kCNZ.js";import"./DirectionProvider-CoCBDOgA.js";import"./chevron-up-D1IvVPK0.js";import"./SelectSeparator-B_dp0Fz1.js";import"./ListboxSeparator-DEtOgf3e.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-q42S5S1s.js";import"./getPseudoElementBounds-D-6Z6lLm.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-BkoRoD-4.js";import"./CompositeList-DWi2p4Z3.js";import"./useCompositeListItem-BiyfPf-S.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-B-r9d2Ar.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
