import{j as m,r as d}from"./iframe-D3pIidsu.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-IKDNOs2u.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-DeI4342U.js";import"./index-BTRuPAwt.js";import"./index-C47OQs3e.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-zwmtprxj.js";import"./overlay-events-DDM41l3m.js";import"./multi-search-select-CsFqEmG8.js";import"./field-presentation-DpmZzs7k.js";import"./numeric-defaults-CEb0hA8-.js";import"./command-parts-DZhM5Hlj.js";import"./slot-DNXUOYhi.js";import"./useRender-KrWdzQwH.js";import"./useRenderElement-BvM6FtnP.js";import"./Input-D2a6xPU4.js";import"./useIsoLayoutEffect-Df5ZU16Z.js";import"./useTimeout-tlnq5QSv.js";import"./useOnMount-B-Y30Gqm.js";import"./useLabelableId-DBMpliK5.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DJFmhM5g.js";import"./reason-parts-ChcS7rda.js";import"./useValueChanged-ChjeA-Va.js";import"./search-GbNOUeUH.js";import"./createLucideIcon-I5Bt1XBP.js";import"./popover-BPww2RtZ.js";/* empty css                 */import"./overlay-anchored-gjjT3V-t.js";import"./TooltipProvider-c75YCsZk.js";import"./ReactStore-Bit35Lzj.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-tAmYmQso.js";import"./with-selector-BbsTUqys.js";import"./FloatingRootStore-BNdwPbyW.js";import"./useOpenChangeComplete-DXbFiLUa.js";import"./useAnimationFrame-0aJsgPJ2.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-D_bPRChf.js";import"./store-ymxBurwk.js";import"./useValueAsRef-KBKeBDVy.js";import"./safePolygon-BPffhyW_.js";import"./useFocus-DbIkiuxd.js";import"./usePopupHandleStore-DzOc4F9l.js";import"./FloatingPortalLite-C4EFydJQ.js";import"./usePositioner-BpnMWLA4.js";import"./DirectionContext-CK7Y1UEa.js";/* empty css                            */import"./PopoverPopup-TIlAoveY.js";import"./useButton-C5blknwS.js";import"./useTriggerFocusGuards-DtNvbKeR.js";import"./useOpenInteractionType-CoqEDSmK.js";import"./inertValue-Cv1ZIFWW.js";import"./useTriggerSwitchTransition-BWlY7EYr.js";import"./useAnchoredPopupScrollLock-t0FESje1.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Dr3hjLiJ.js";import"./PreviewCardPopup-D1JcKpL7.js";import"./use-group-length-DhWdBc_C.js";import"./ProxyLoader-Bas06dw3.js";import"./useTranslation-eQM67akj.js";import"./Typography-CGC5By5x.js";import"./tooltip-k1e7uxVn.js";import"./x-ASgunnQh.js";import"./chevron-down-CaJvMKbt.js";import"./check-C8trVWtI.js";import"./DirectionProvider-DasP82Td.js";import"./chevron-up-CY5ANnYW.js";import"./SelectSeparator-D4OzD_Mx.js";import"./ListboxSeparator-CwrgcJSb.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-b7R0k2is.js";import"./getPseudoElementBounds-DVWTeY0c.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-BJUS3eG4.js";import"./CompositeList-Cs43YqIk.js";import"./useCompositeListItem-DEC_uWyG.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-DLjWFvNj.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
