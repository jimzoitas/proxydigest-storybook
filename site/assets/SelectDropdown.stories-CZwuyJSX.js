import{j as m,r as d}from"./iframe-DmT36txJ.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-DnO6FStG.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-EwtSDt9J.js";import"./index-huqZoExd.js";import"./index-BIJPiZvI.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-BhqWm59-.js";import"./overlay-events-BlIHYsv5.js";import"./multi-search-select-CmylQd72.js";import"./field-presentation-BicwlNZt.js";import"./numeric-defaults-DSEJjs7i.js";import"./command-parts-D6O0isTt.js";import"./slot-CxzD90YJ.js";import"./useRender-DWoQ0tpy.js";import"./useRenderElement-BGiW4-44.js";import"./Input-CEluKNKz.js";import"./useIsoLayoutEffect-DcF_A7ta.js";import"./useTimeout-CXWTuvPf.js";import"./useOnMount-DBiDATVR.js";import"./useSetFieldFocused-DrlMH-Qp.js";import"./useBaseUiId-324eSIC4.js";import"./reason-parts-CGY_89vY.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BN4fhzSF.js";import"./search-BS7C5do4.js";import"./createLucideIcon-DA1k4Mg_.js";import"./popover-Dm_pk8Mw.js";/* empty css                 */import"./overlay-anchored-C3WPpt3R.js";import"./TooltipProvider-CYTMbzg5.js";import"./ReactStore-CPCBxJd-.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-B9xXMgxR.js";import"./with-selector-1yfeg8BW.js";import"./FloatingRootStore-CMivMYh8.js";import"./useOpenChangeComplete-BvGKX_5K.js";import"./useAnimationFrame-DOulkLTq.js";import"./useTransitionStatus-Iuyue52Q.js";import"./store-Do1g5fNY.js";import"./useValueAsRef-Bok1gy6o.js";import"./safePolygon-fVj44IuO.js";import"./useFocus-Doa_EjkO.js";import"./usePopupHandleStore-zxS4B6pg.js";import"./FloatingPortalLite-Cr1TxAOE.js";import"./usePositioner-DkU-izN-.js";import"./DirectionContext-afgOTGW3.js";/* empty css                            */import"./PopoverPopup-B1VJ9fW_.js";import"./useButton-OYxZZYKg.js";import"./useTriggerFocusGuards-ChCpw7Nj.js";import"./useOpenInteractionType-CpYV-QlR.js";import"./inertValue-Cr0cyC5x.js";import"./useTriggerSwitchTransition-B755CPyM.js";import"./useAnchoredPopupScrollLock-BJOsa20z.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-9eBfkB_I.js";import"./PreviewCardPopup-CY6B1oHB.js";import"./use-group-length-BvF1tuUh.js";import"./ProxyLoader-DGW6WZ6J.js";import"./useTranslation-COK5jVkW.js";import"./Typography-SuB0JZWC.js";import"./tooltip-CQiXuyZG.js";import"./x-BCMJtoJ1.js";import"./chevron-down-BsG-CQJ5.js";import"./check-D2JdcczT.js";import"./DirectionProvider-OYzWeGWM.js";import"./chevron-up-Clx2Sso2.js";import"./SelectSeparator-DRB5wUVx.js";import"./ListboxSeparator-780eO_Fb.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DPIVdf48.js";import"./getPseudoElementBounds-FvpW2Fxc.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-DDoEsNQP.js";import"./CompositeList-C56VBb3E.js";import"./useCompositeListItem-DHfh1JjY.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-0RfG7S_L.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
