import{j as m,r as d}from"./iframe-5YWdLWvk.js";import{i as b}from"./input-sizes-XwbgYqup.js";/* empty css                      */import{S as w}from"./index-fVzsTUfG.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-C0hEHb_c.js";import"./index-BJ1JhSrz.js";import"./index-DfiLokdj.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-D4GwoNgL.js";import"./overlay-events-DVrKvywc.js";import"./multi-search-select-BGX5o7KZ.js";import"./field-presentation-C_R30uxJ.js";import"./numeric-defaults-DiayYBSE.js";import"./command-parts-CypEvtL4.js";import"./slot-D7kdkUbH.js";import"./useRender-B-ACZuby.js";import"./useRenderElement-CiA_NMPE.js";import"./Input-DQ4g0g8D.js";import"./useIsoLayoutEffect-MWtCHQ5H.js";import"./useTimeout-BMY9E_Wp.js";import"./useOnMount-CcTcuB5v.js";import"./useLabelableId-DF4hMugY.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-B34QWywP.js";import"./reason-parts-C9Am5qbz.js";import"./useValueChanged-BiOPoPUW.js";import"./search-DQPsy4CF.js";import"./createLucideIcon-B7TwRUtu.js";import"./popover-Br40ZcuV.js";/* empty css                 */import"./overlay-anchored-CqKG44XK.js";import"./TooltipProvider-DhdpxrLr.js";import"./ReactStore-CurJ96xD.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-C6HdrS4y.js";import"./with-selector-Dc_kpz3_.js";import"./FloatingRootStore-B4JPezn7.js";import"./useOpenChangeComplete-BrcJMexk.js";import"./useAnimationFrame-CeSuFspF.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-p3pVRnCO.js";import"./store-DxgiQMY4.js";import"./useValueAsRef-DEuQJRMF.js";import"./safePolygon-Bt-e90Qw.js";import"./useFocus-DmScLt1J.js";import"./usePopupHandleStore-DzNQsjJy.js";import"./FloatingPortalLite-CeEFf_LM.js";import"./usePositioner-8ctg2bNJ.js";import"./DirectionContext-CgDI_GKV.js";/* empty css                            */import"./PopoverPopup-Cg2pjb19.js";import"./useButton-aVub1lOt.js";import"./useTriggerFocusGuards-i2LipV-q.js";import"./useOpenInteractionType-IXUfJ5Qs.js";import"./inertValue-CIZECjDm.js";import"./useTriggerSwitchTransition-y5nxORA9.js";import"./useAnchoredPopupScrollLock-Bq8DE9z7.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BW3w_SqO.js";import"./PreviewCardPopup-DVrJV-V6.js";import"./use-group-length-DZkNx704.js";import"./ProxyLoader-YIybdYVh.js";import"./useTranslation-DR4W0xqz.js";import"./Typography-BUnByE2N.js";import"./tooltip-DjA2mvRV.js";import"./x-1QwISPkM.js";import"./chevron-down-BQWWmA6c.js";import"./check-CytcpYpH.js";import"./DirectionProvider-rtKVxL_w.js";import"./chevron-up-BoLcuFKs.js";import"./SelectSeparator-B_G28efg.js";import"./ListboxSeparator-CWcnLchE.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-tnCLcz7G.js";import"./getPseudoElementBounds-DMHTUDWq.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-ZNkWgEST.js";import"./CompositeList-C7-L_hUf.js";import"./useCompositeListItem-DVUmgJPC.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-CARF2i3b.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
