import{j as m,r as d}from"./iframe-DKlsR6XM.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-ts4wobly.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-BcbkYkYx.js";import"./index-GGqXh_l6.js";import"./index-348cnJUU.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button--fCpuktF.js";import"./overlay-events-DEFZP970.js";import"./multi-search-select-C7F69Aw6.js";import"./field-presentation-B-Fg28Bs.js";import"./numeric-defaults-Da8AK_45.js";import"./command-parts-BFk3Udff.js";import"./slot-Cb5GdWSl.js";import"./useRender-C5TRkSna.js";import"./useRenderElement-CLiMMVEF.js";import"./Input-BAF-go3k.js";import"./useIsoLayoutEffect-BnKAN8VM.js";import"./useTimeout-DPjM2lmj.js";import"./useOnMount-Blrq9ERs.js";import"./useSetFieldFocused-BbdpcXJa.js";import"./useBaseUiId-JUgFtSut.js";import"./reason-parts-B8-hUmJo.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-DMpA857U.js";import"./search-TF-5oO0f.js";import"./createLucideIcon-DBRTkUs4.js";import"./popover-BPLEzpDY.js";/* empty css                 */import"./overlay-anchored-BaE_7ylf.js";import"./TooltipProvider-BXS_d8xg.js";import"./ReactStore-kZoI-mY9.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-WpFMeDJC.js";import"./with-selector-ZDleHz2A.js";import"./FloatingRootStore-9Ka4LwmZ.js";import"./useOpenChangeComplete-COoYurnW.js";import"./useAnimationFrame-BrkQX-qO.js";import"./useTransitionStatus-Ccnanaop.js";import"./store-DIkcYtr-.js";import"./useValueAsRef-C23J5UFp.js";import"./safePolygon-5ZjfpmVA.js";import"./useFocus--EDHH3Xx.js";import"./usePopupHandleStore-BgLJXJEX.js";import"./FloatingPortalLite-CWa64otq.js";import"./usePositioner-Cqb-8d5-.js";import"./DirectionContext-DYvfZaQG.js";/* empty css                            */import"./PopoverPopup-BB9m3Fqr.js";import"./useButton-BoQA8JIE.js";import"./useTriggerFocusGuards-LG7Kyl9W.js";import"./useOpenInteractionType-eUM3wgI6.js";import"./inertValue-bcI31tuJ.js";import"./useTriggerSwitchTransition-37RRZfNJ.js";import"./useAnchoredPopupScrollLock-CnQuglCw.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BnikWYbh.js";import"./PreviewCardPopup-CGYByxft.js";import"./use-group-length-ByiyuQWZ.js";import"./ProxyLoader-Cwgow4E_.js";import"./useTranslation-B_gB2kvX.js";import"./Typography-BPbFV_WM.js";import"./tooltip-DAvNmfgR.js";import"./x-CH3sB2za.js";import"./chevron-down-Cqu_aLaE.js";import"./check-BIWe_Eha.js";import"./DirectionProvider-Db1sbSxO.js";import"./chevron-up-B1dfuZsI.js";import"./SelectSeparator-2CEvnAHa.js";import"./ListboxSeparator-BGATJAzD.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-UKjQJeGo.js";import"./getPseudoElementBounds-DtBnlvKm.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-BI_nWCPb.js";import"./CompositeList-D2FIdYmN.js";import"./useCompositeListItem-DwVNHKiE.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-DERYOmsB.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
