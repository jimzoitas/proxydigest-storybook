import{j as m,r as d}from"./iframe-DQpqE2pS.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-Cufmf9pr.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-DfivWGfq.js";import"./index-274SXzC4.js";import"./index-BuxRfbHs.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-DByE8aJm.js";import"./overlay-events-BO0t6IPQ.js";import"./multi-search-select-DC2CAwlR.js";import"./field-presentation-D9psN4WF.js";import"./numeric-defaults-C8oNDY07.js";import"./command-parts-DbJEqUJk.js";import"./slot-Ce4_MghQ.js";import"./useRender-DrB68xjM.js";import"./useRenderElement-HJJlASpx.js";import"./Input-tl9qcKC8.js";import"./useIsoLayoutEffect-D-e6sDfw.js";import"./useTimeout-Ds-KvK0t.js";import"./useOnMount-C1dheb-X.js";import"./useSetFieldFocused-DDl8Z8Am.js";import"./useBaseUiId-ClTkTujT.js";import"./reason-parts-BgEWQaqm.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CMmeT5W5.js";import"./search-DPEConXs.js";import"./createLucideIcon-DDxnNHRJ.js";import"./popover-DLSkL9b5.js";/* empty css                 */import"./overlay-anchored-hlXBv8EH.js";import"./TooltipProvider-zBB1wf29.js";import"./ReactStore-eQDRcgU1.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CnKBI8rt.js";import"./with-selector-B4oTYoCS.js";import"./FloatingRootStore-D3P0DKFN.js";import"./useOpenChangeComplete-Dm6076-A.js";import"./useAnimationFrame-93VAhs9T.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-8RXFzGdB.js";import"./store-CZWxX8Zw.js";import"./useValueAsRef-ByjLnbNl.js";import"./safePolygon-BJse-13c.js";import"./useFocus-B-8iweQT.js";import"./usePopupHandleStore-D6OJ0KW8.js";import"./FloatingPortalLite-Dgczfe68.js";import"./usePositioner-C-cMwdD_.js";import"./DirectionContext-BZi2DdLR.js";/* empty css                            */import"./PopoverPopup-CYy9b8Ro.js";import"./useButton-Cp-qhn6C.js";import"./useTriggerFocusGuards-BCrsQgrd.js";import"./useOpenInteractionType-D45EnSKN.js";import"./inertValue-CrfpI9rZ.js";import"./useTriggerSwitchTransition-BFgKihV9.js";import"./useAnchoredPopupScrollLock-CcTuHaQj.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Dj0ViijW.js";import"./PreviewCardPopup-DQpugWIX.js";import"./use-group-length-DbdomeFm.js";import"./ProxyLoader-DoWB-d7A.js";import"./useTranslation-CWCZ0ZyR.js";import"./Typography-D3EGhPOX.js";import"./tooltip-CFX42P4T.js";import"./x-tPAbNted.js";import"./chevron-down-CJfnYMh1.js";import"./check-7xtMvzlD.js";import"./DirectionProvider-C1BeZXEU.js";import"./chevron-up-DAIrwg_P.js";import"./SelectSeparator-C7WagOB4.js";import"./ListboxSeparator-C0c4wtFv.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-D8VzRSH-.js";import"./getPseudoElementBounds-TT57eNwQ.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-BXocUkHf.js";import"./CompositeList-cB9wrzOK.js";import"./useCompositeListItem-aFIm_xVo.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-C1DgbJRn.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
