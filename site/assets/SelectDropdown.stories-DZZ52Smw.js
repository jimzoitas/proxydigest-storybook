import{j as m,r as d}from"./iframe-BqyRI7XT.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-CSNBhSbQ.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-ncyq2N0c.js";import"./index-l0XG_wcT.js";import"./index-hfHH_zDb.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-BdvSZ6q_.js";import"./overlay-events-6rdcp6gC.js";import"./multi-search-select-C134J02u.js";import"./field-presentation-CAH8qp5g.js";import"./numeric-defaults-RYMSUR0g.js";import"./command-parts-uN_43Oq4.js";import"./slot-CD7ShFmX.js";import"./useRender-OJu6zkAC.js";import"./useRenderElement-DmpkSUlN.js";import"./Input-BkcYtxub.js";import"./useIsoLayoutEffect-CNWMITqV.js";import"./useTimeout-B9skhjeI.js";import"./useOnMount-jiYv8M3Q.js";import"./useSetFieldFocused-qnHLW77R.js";import"./useBaseUiId-B89Jw3Eh.js";import"./reason-parts-Bm5TGHuY.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BiCkL-d4.js";import"./search-BO3fEOm6.js";import"./createLucideIcon-BV7tV6Oc.js";import"./popover-IfU9o7V6.js";/* empty css                 */import"./overlay-anchored-CEQqlQEO.js";import"./TooltipProvider-Bedk7My_.js";import"./ReactStore-J9G1XBVp.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CjUqMSzB.js";import"./with-selector-Dm_YqNEm.js";import"./FloatingRootStore-CywdnQDE.js";import"./useOpenChangeComplete-5_5zF4ns.js";import"./useAnimationFrame-CBxNBtgK.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DeEut9uK.js";import"./store-BNnog4GV.js";import"./useValueAsRef-B8YGbS_J.js";import"./safePolygon-BifxtSdQ.js";import"./useFocus-CyseS1XB.js";import"./usePopupHandleStore-BW6bq_Gw.js";import"./FloatingPortalLite-DGBxkaKp.js";import"./usePositioner-CObezFNP.js";import"./DirectionContext-DJ2NxFUL.js";/* empty css                            */import"./PopoverPopup-C-aK5Yui.js";import"./useButton-4qVxQ8QD.js";import"./useTriggerFocusGuards-C6L3X-u6.js";import"./useOpenInteractionType-BLmDZYBJ.js";import"./inertValue-BDbPDorW.js";import"./useTriggerSwitchTransition-VmP-8NrQ.js";import"./useAnchoredPopupScrollLock-wHgOYlNS.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CJ2dxkwq.js";import"./PreviewCardPopup-MkpkZtmj.js";import"./use-group-length-Kkx9mdvZ.js";import"./ProxyLoader-BH4nLBBw.js";import"./useTranslation-DGrvENSO.js";import"./Typography-lBfDlBC_.js";import"./tooltip-BDThFpsJ.js";import"./x-DCPh30wA.js";import"./chevron-down-CExmkL31.js";import"./check-IZXV84B4.js";import"./DirectionProvider-C1MFftJo.js";import"./chevron-up-DhRODzW9.js";import"./SelectSeparator-BoweDZaW.js";import"./ListboxSeparator-BcZMmjJ7.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BngKrvud.js";import"./getPseudoElementBounds-TjcKAufl.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-BlsH5Six.js";import"./CompositeList-ICCldXuP.js";import"./useCompositeListItem-BtjU02ls.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-DxDYUDjD.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
