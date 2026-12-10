import{j as m,r as d}from"./iframe-V06HJdK_.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-B-eA7oJE.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-Bb0bF8Pc.js";import"./index-CWz8S3mx.js";import"./index-AWjvUj55.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-DdHU4-JR.js";import"./overlay-events-Iqq70ZQI.js";import"./multi-search-select-BpPW1iXf.js";import"./field-presentation-BdLGSRdB.js";import"./numeric-defaults-CEb0hA8-.js";import"./command-parts-JYwz4Jzr.js";import"./slot-m27eK3Lc.js";import"./useRender-DpbXPDyf.js";import"./useRenderElement-BlP6vld-.js";import"./Input-Dk4-voOh.js";import"./useIsoLayoutEffect-t8Dv-PTp.js";import"./useTimeout-kkpHo-pI.js";import"./useOnMount-DZvbq-zy.js";import"./useLabelableId-RAtCH8K4.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-BZcoGFV5.js";import"./reason-parts-DIkCOB6o.js";import"./useValueChanged-B5GCCfOF.js";import"./search-Cz8uoZSN.js";import"./createLucideIcon-DPWUeVTS.js";import"./popover-BeBXMNqP.js";/* empty css                 */import"./overlay-anchored-BrlfKpvK.js";import"./TooltipProvider-Cg-_o9UF.js";import"./ReactStore-WgN2Loua.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-ZzMua6RU.js";import"./with-selector-C746CyUb.js";import"./FloatingRootStore-D8VLIvXn.js";import"./useOpenChangeComplete-BnjwVmJV.js";import"./useAnimationFrame-CR9wg-Qk.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BU44-aeI.js";import"./store-INJir0Sv.js";import"./useValueAsRef-BlcKJec_.js";import"./safePolygon-BX8t9mb0.js";import"./useFocus-qMpfn2x1.js";import"./usePopupHandleStore-CzVtlqgG.js";import"./FloatingPortalLite-BpzuB1Bb.js";import"./usePositioner-D3ENuDqn.js";import"./DirectionContext-BpjKQnTz.js";/* empty css                            */import"./PopoverPopup-CBAgA5Lw.js";import"./useButton-ERvNOMVz.js";import"./useTriggerFocusGuards-BQU602pF.js";import"./useOpenInteractionType-DgLQXPun.js";import"./inertValue-CXa8bl6j.js";import"./useTriggerSwitchTransition-WK0n2IrX.js";import"./useAnchoredPopupScrollLock-Cv6ubFhc.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-mB8MryDl.js";import"./PreviewCardPopup-tIwAQ1B3.js";import"./use-group-length-CjK5oS9b.js";import"./ProxyLoader-C9098Im_.js";import"./useTranslation-Co8rytab.js";import"./Typography-BbZVK5t8.js";import"./tooltip-CL_NaC1o.js";import"./x-DmWMbhe0.js";import"./chevron-down-DHjw7cos.js";import"./check-CutJiDhM.js";import"./DirectionProvider-REnvxmQk.js";import"./chevron-up-BoFcw4Ri.js";import"./SelectSeparator-CAYk0SUy.js";import"./ListboxSeparator-B77scDzX.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BqTcfynJ.js";import"./getPseudoElementBounds-V7rT5XYu.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-DzkNk3xo.js";import"./CompositeList-CyiqzRqj.js";import"./useCompositeListItem-D6F3lAW1.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-Cl68Hwuq.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
