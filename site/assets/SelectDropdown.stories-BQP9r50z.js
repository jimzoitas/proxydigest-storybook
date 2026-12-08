import{j as m,r as d}from"./iframe-DLNFL_o8.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-B2NHyn-w.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-C7SeCIn3.js";import"./index-D2Kc0C8N.js";import"./index-DP-Dpp26.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-DtCAb3dR.js";import"./overlay-events-CwZ6Erku.js";import"./multi-search-select-C5aS9Uvf.js";import"./field-presentation-B2AzdUUu.js";import"./numeric-defaults-BpAJhb5R.js";import"./command-parts-DL1P3O-n.js";import"./slot-0I2QiHkm.js";import"./useRender-ClNN4CTJ.js";import"./useRenderElement-DQHwk9OL.js";import"./Input-CMYI4Jao.js";import"./useIsoLayoutEffect-DylZTG0L.js";import"./useTimeout-ClTxbQpQ.js";import"./useOnMount-CXxKKdZd.js";import"./useLabelableId-C6cY6qwh.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-Cseqhopy.js";import"./reason-parts-Dy-t-7AA.js";import"./useValueChanged-B-DKwdKg.js";import"./search-DcKumxpv.js";import"./createLucideIcon-Hj_18kPi.js";import"./popover-DoTCED2Y.js";/* empty css                 */import"./overlay-anchored-CujBXqY3.js";import"./TooltipProvider-BrxajKYE.js";import"./ReactStore-BaGh-yO_.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DIYuifnq.js";import"./with-selector-ChBtnuEC.js";import"./FloatingRootStore-BcdvgP0Z.js";import"./useOpenChangeComplete-DqlFH3FD.js";import"./useAnimationFrame-CYZe-dlQ.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BV5IGC-x.js";import"./store-h6NNQ3sq.js";import"./useValueAsRef-Xl_eab5f.js";import"./safePolygon-CeF4sa6r.js";import"./useFocus-BfGVM356.js";import"./usePopupHandleStore-BbQPrRJZ.js";import"./FloatingPortalLite-DPdffMOn.js";import"./usePositioner-e29y-Bip.js";import"./DirectionContext-CEWxU5kL.js";/* empty css                            */import"./PopoverPopup-C1wcPOks.js";import"./useButton-pbsDKlJO.js";import"./useTriggerFocusGuards-KXJ3HGzp.js";import"./useOpenInteractionType-CDnm5vUD.js";import"./inertValue-DTwiBmmM.js";import"./useTriggerSwitchTransition-CEMvBmq0.js";import"./useAnchoredPopupScrollLock-C9MJ0N2c.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-C6J0ilC1.js";import"./PreviewCardPopup-nsHqBFi5.js";import"./use-group-length-Ca0Rsj9E.js";import"./ProxyLoader-CVuwdhoV.js";import"./useTranslation-ks8a9mu8.js";import"./Typography-DUzobYNs.js";import"./tooltip-DRGycZHM.js";import"./x-C5zrM1Ep.js";import"./chevron-down-C1UkRT0e.js";import"./check-DbrPmKl1.js";import"./DirectionProvider-CQY-6QsG.js";import"./chevron-up-xLaZL5Ug.js";import"./SelectSeparator-CXqIRfU8.js";import"./ListboxSeparator-CUDdvVkS.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BbeaqxtO.js";import"./getPseudoElementBounds-C1W4JQPn.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-BZI0QHnw.js";import"./CompositeList-CJmslPwv.js";import"./useCompositeListItem-vNhBxor8.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-C60qlCWB.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
