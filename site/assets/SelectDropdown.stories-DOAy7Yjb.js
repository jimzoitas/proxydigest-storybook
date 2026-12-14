import{j as m,r as d}from"./iframe-DqysyKgU.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-Cot0QZhM.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-DJCZ_EWg.js";import"./index-B_5hGyID.js";import"./index-2LTfK-9M.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-Dd2Lwn6L.js";import"./overlay-events-tDrftSv-.js";import"./multi-search-select-DZg1q_ad.js";import"./field-presentation-CfDKoUHP.js";import"./numeric-defaults-Cin2B-GS.js";import"./command-parts-B4SWY1wc.js";import"./slot-CHVFU_GA.js";import"./useRender-CVeT4MAM.js";import"./useRenderElement-BwAc4f20.js";import"./Input-BiltUohB.js";import"./useIsoLayoutEffect-Ctem3BXr.js";import"./useTimeout-BCua0deO.js";import"./useOnMount-DwVLf5U5.js";import"./useSetFieldFocused-DOpWWU8R.js";import"./useBaseUiId-B-N8Ci_0.js";import"./reason-parts-CL3gZYqn.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-C79vUu3q.js";import"./search-Dn-Wsg-m.js";import"./createLucideIcon-BmqEkrRq.js";import"./popover-B_J2wS1N.js";/* empty css                 */import"./overlay-anchored-C4TqI-_k.js";import"./TooltipProvider-BZschEh9.js";import"./ReactStore-CC-kT2WH.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CE8J6WAs.js";import"./with-selector-CnG-1beq.js";import"./FloatingRootStore-B4k8gGW5.js";import"./useOpenChangeComplete-CLngVyGY.js";import"./useAnimationFrame-Cm-t9yFf.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-B-y59qjF.js";import"./store-Vi8CYh6Z.js";import"./useValueAsRef-_OXW-Tp4.js";import"./safePolygon-DUCwM5bW.js";import"./useFocus-EzpTrmwv.js";import"./usePopupHandleStore-BaNvO3-1.js";import"./FloatingPortalLite-CCshFx5h.js";import"./usePositioner-CB9gWms4.js";import"./DirectionContext-DjAW27GI.js";/* empty css                            */import"./PopoverPopup-eNV1RYqS.js";import"./useButton-CVLyGkpJ.js";import"./useTriggerFocusGuards-BXSfVxRo.js";import"./useOpenInteractionType-D3PxL-SM.js";import"./inertValue-Boy5lLn7.js";import"./useTriggerSwitchTransition-D61enqoM.js";import"./useAnchoredPopupScrollLock-CwW1EIZ9.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-C098ft1g.js";import"./PreviewCardPopup-DK933nut.js";import"./use-group-length-C0yXfH8q.js";import"./ProxyLoader-DGn65RqM.js";import"./useTranslation-BYiDQyBQ.js";import"./Typography-Dd0dF5GL.js";import"./tooltip-DdIJwfLT.js";import"./x-gFsi4VEo.js";import"./chevron-down-D7qYNtR9.js";import"./check-CbfjOL6g.js";import"./DirectionProvider-pdMJK6sA.js";import"./chevron-up-CHNlqkar.js";import"./SelectSeparator-Beio5TUy.js";import"./ListboxSeparator-BS1rqwPX.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CA6x0lJF.js";import"./getPseudoElementBounds-Dq3DIFB2.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-C6mSwZpH.js";import"./CompositeList-DUmspVn0.js";import"./useCompositeListItem-dDACiVra.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-BijXaQXr.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
