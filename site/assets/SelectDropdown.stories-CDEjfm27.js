import{j as m,r as d}from"./iframe-DSnPVfSx.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-Yf__nOIC.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-B9YR9fnh.js";import"./index-BnewqLZZ.js";import"./index-C4LTS2Oy.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-ZxHp7gXX.js";import"./overlay-events-BsVa1X2w.js";import"./multi-search-select-DDYzXAjF.js";import"./field-presentation-Crndl-FA.js";import"./numeric-defaults-C4vUe1JI.js";import"./command-parts-BRgDt72k.js";import"./slot-CDylHYNQ.js";import"./useRender-C38QX5WF.js";import"./useRenderElement-CfUyKnMf.js";import"./Input-DUpF9FkS.js";import"./useIsoLayoutEffect-B1J1KsVg.js";import"./useTimeout-jwrGuEg9.js";import"./useOnMount-BD1KVWtN.js";import"./useSetFieldFocused-DboElUsC.js";import"./useBaseUiId-Cune00ej.js";import"./reason-parts-C6ZAbonZ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-TKkqpPbq.js";import"./search-CNb9y6K-.js";import"./createLucideIcon-K5xw-vBV.js";import"./popover-B_KmB1FM.js";/* empty css                 */import"./overlay-anchored-DDW_EZlw.js";import"./TooltipProvider-0uCf0f8Z.js";import"./ReactStore-CK69uc7a.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-W6EpYtBJ.js";import"./with-selector-CuRSG7jS.js";import"./FloatingRootStore-Diftpc_2.js";import"./useOpenChangeComplete-CUdeVdYZ.js";import"./useAnimationFrame-B8sCKFDK.js";import"./useTransitionStatus-B7dI_SmZ.js";import"./store-v-o4khLo.js";import"./useValueAsRef-DxTJ0yI-.js";import"./safePolygon-DsxamGWP.js";import"./useFocus-Cis9T_9A.js";import"./usePopupHandleStore-D0RyTGR5.js";import"./FloatingPortalLite-DNrvvzxs.js";import"./usePositioner-De1NcAfQ.js";import"./DirectionContext-DAt24B8w.js";/* empty css                            */import"./PopoverPopup-Bh9WjanZ.js";import"./useButton-4l6fYCz0.js";import"./useTriggerFocusGuards-CyYg4WDe.js";import"./useOpenInteractionType-C89dP72C.js";import"./inertValue-B4CLku-J.js";import"./useTriggerSwitchTransition-CUCq0Lfa.js";import"./useAnchoredPopupScrollLock-Cx7tKkS1.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-B-DkIgGT.js";import"./PreviewCardPopup-0_ctm_X8.js";import"./use-group-length-LTqU8FVs.js";import"./ProxyLoader-IH69C3X0.js";import"./useTranslation-Cmr88MYt.js";import"./Typography-68rpY_lB.js";import"./tooltip-ewzwCHQV.js";import"./x-D0Zq3qNB.js";import"./chevron-down-BAU4qxnS.js";import"./check-DtHKXZeD.js";import"./DirectionProvider-EuoHSHOR.js";import"./chevron-up-CyPzLN4v.js";import"./SelectSeparator-BiwG6SBC.js";import"./ListboxSeparator-C7KP7Q5y.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BtSonlQt.js";import"./getPseudoElementBounds-BD6FBRiL.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-BAQsg0Xd.js";import"./CompositeList-BVYf2leB.js";import"./useCompositeListItem-5p0FazMz.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-BWUtimOU.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
