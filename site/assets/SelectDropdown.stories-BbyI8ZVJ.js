import{j as m,r as d}from"./iframe-Dmyngb4V.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-DY0Y-LUH.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-Cer5bReM.js";import"./index-BbyXlttI.js";import"./index-BfUWrE72.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-CSkEu_NV.js";import"./overlay-events-BuSfbj35.js";import"./multi-search-select-JDq4sg-M.js";import"./field-presentation-CY35GvI9.js";import"./numeric-defaults-BBH2NAi5.js";import"./command-parts-COqKQC-f.js";import"./slot-BBu7yhpm.js";import"./useRender-ahbmlYll.js";import"./useRenderElement-B1YAQvgS.js";import"./Input-3hz-oOv1.js";import"./useIsoLayoutEffect-CzffXN8j.js";import"./useTimeout-XQb_tROR.js";import"./useOnMount-BpUexqoz.js";import"./useSetFieldFocused-DzSOvDcp.js";import"./useBaseUiId-1t8gcawr.js";import"./reason-parts-Du4czrXG.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-Bya6pv8p.js";import"./search-DHCYR97H.js";import"./createLucideIcon-JdDLLUQY.js";import"./popover-DgsilohO.js";/* empty css                 */import"./overlay-anchored-Dv9reLCi.js";import"./TooltipProvider-CGjAFkxb.js";import"./ReactStore-LDacODwM.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-ZQ_yBXiM.js";import"./with-selector-CWTQEFPA.js";import"./FloatingRootStore-DpEmV2YM.js";import"./useOpenChangeComplete-D6xI54gw.js";import"./useAnimationFrame-B5uLvDAm.js";import"./useTransitionStatus-scB9qa2X.js";import"./store-DFRJqBcJ.js";import"./useValueAsRef-CUrVVf3V.js";import"./safePolygon-CfyvACTU.js";import"./useFocus-BMCLtAJE.js";import"./usePopupHandleStore-Bte6ha46.js";import"./FloatingPortalLite-CoC1YkYs.js";import"./usePositioner-DU6me53k.js";import"./DirectionContext-DtFFlKuG.js";/* empty css                            */import"./PopoverPopup-DGGylR9F.js";import"./useButton-QOnxzq6X.js";import"./useTriggerFocusGuards-Nt9opNXS.js";import"./useOpenInteractionType-C1_ULxCe.js";import"./inertValue-C659g-sp.js";import"./useTriggerSwitchTransition-CFZ7ycwa.js";import"./useAnchoredPopupScrollLock-pbc0ZIcH.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CgTmpuEl.js";import"./PreviewCardPopup-BoS95jPy.js";import"./use-group-length-72WJilOj.js";import"./ProxyLoader-D7DGOMOU.js";import"./useTranslation-QG2KDsKU.js";import"./Typography-B6MM7B2M.js";import"./tooltip-BxWZZxyZ.js";import"./x-BmKyvWml.js";import"./chevron-down-BqOBD6cm.js";import"./check-DfX2Qbgo.js";import"./DirectionProvider-CZS1LhyF.js";import"./chevron-up-DoBblnVz.js";import"./SelectSeparator-CacjyzTE.js";import"./ListboxSeparator-0b7RN9jw.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-C6xPHDDD.js";import"./getPseudoElementBounds-D0oBv6OD.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-CDWHWime.js";import"./CompositeList-Cgh2raBd.js";import"./useCompositeListItem-BAgwE973.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-CY9ZzIME.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
