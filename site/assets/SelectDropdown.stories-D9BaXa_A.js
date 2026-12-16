import{j as m,r as d}from"./iframe-mtHtdsXJ.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-DNyQ7Khx.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-BOtzenFu.js";import"./index-B8_-sI8r.js";import"./index-BsFdiCrY.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-CKFJmVMV.js";import"./overlay-events-BEEhIRml.js";import"./multi-search-select-BuIi2CEJ.js";import"./field-presentation-CatYBLXb.js";import"./numeric-defaults-Vreoz46H.js";import"./command-parts-BQXlAVNl.js";import"./slot-DxVSX4H1.js";import"./useRender-CZhf_Pj2.js";import"./useRenderElement-CNACO8ma.js";import"./Input-BOjtHHM4.js";import"./useIsoLayoutEffect-YOPPLn9D.js";import"./useTimeout-CL5bejsV.js";import"./useOnMount-D3QEy1OR.js";import"./useSetFieldFocused-B18NzA6O.js";import"./useBaseUiId-DFsSg9c9.js";import"./reason-parts-BfwX6fKt.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BUCZfVAV.js";import"./search-BsLIUwVv.js";import"./createLucideIcon-n-x7EfcM.js";import"./popover-B-JwtHzN.js";/* empty css                 */import"./overlay-anchored-DUNX1rP3.js";import"./TooltipProvider-BYGhDwWG.js";import"./ReactStore-Cix9Tpzl.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DBQiYVwq.js";import"./with-selector-BNN59UGf.js";import"./FloatingRootStore-CHjlzIL0.js";import"./useOpenChangeComplete-C5r8E8XR.js";import"./useAnimationFrame-B2byNj0p.js";import"./useTransitionStatus-qXnLxg8m.js";import"./store-D1DelQVc.js";import"./useValueAsRef-zMMU7e3a.js";import"./safePolygon-Dy8DuzC2.js";import"./useFocus-CPCLfQL7.js";import"./usePopupHandleStore-Douzqjkk.js";import"./FloatingPortalLite-CpuN0H3q.js";import"./usePositioner-C7LP9EJZ.js";import"./DirectionContext-C369W_R3.js";/* empty css                            */import"./PopoverPopup-BdxT9SwK.js";import"./useButton-BMxMO9DA.js";import"./useTriggerFocusGuards-CZypFj49.js";import"./useOpenInteractionType-DKpwBdLH.js";import"./inertValue-BwiYVyb-.js";import"./useTriggerSwitchTransition-DMjktNG-.js";import"./useAnchoredPopupScrollLock-Bfi8yvfR.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CGuRDf3D.js";import"./PreviewCardPopup-CwvhcLsm.js";import"./use-group-length-B9zd2cd9.js";import"./ProxyLoader-BtUL7jaq.js";import"./useTranslation-HISM1idW.js";import"./Typography-GkdrdL0i.js";import"./tooltip-CAtaI62C.js";import"./x-CC60MsKW.js";import"./chevron-down-CjAUhPqY.js";import"./check-9HvD7wvy.js";import"./DirectionProvider-CSIeaObV.js";import"./chevron-up-BXt9rvSB.js";import"./SelectSeparator-DCUACDwU.js";import"./ListboxSeparator-C4uDJLIh.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-Bop781Ny.js";import"./getPseudoElementBounds-BmdQs2rB.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-D04ljwd8.js";import"./CompositeList-BMobPPzL.js";import"./useCompositeListItem-D-0RSdIL.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-CCiwjRuE.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
