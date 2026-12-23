import{j as m,r as d}from"./iframe--lUCpGgJ.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-BxQoTFZ8.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-B0qTGxxT.js";import"./index-DF6pDMWZ.js";import"./index-yd6ni-bC.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-Cy5e64nk.js";import"./overlay-events-CnX-QLoA.js";import"./multi-search-select-DRNSHu5s.js";import"./field-presentation-Cv92jW53.js";import"./numeric-defaults-Da8AK_45.js";import"./command-parts-dBtDcsbZ.js";import"./slot-ChNmCH-Q.js";import"./useRender-aRmiq9Wg.js";import"./useRenderElement-p3KQMu65.js";import"./Input-Cq3G3ehn.js";import"./useIsoLayoutEffect-bOg3ttA8.js";import"./useTimeout-BnJoqPgA.js";import"./useOnMount-CKiozzbL.js";import"./useSetFieldFocused-WlS383F-.js";import"./useBaseUiId-CmvV9zgr.js";import"./reason-parts-DcNCdtyY.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-B9-UOONt.js";import"./search-D4rL3bfb.js";import"./createLucideIcon-C5mvLbmv.js";import"./popover-CV9WLiHo.js";/* empty css                 */import"./overlay-anchored-DcYlw5Sq.js";import"./TooltipProvider-DSWoVgs1.js";import"./ReactStore-D7AccLJt.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BtBE2jrx.js";import"./with-selector-DACimwEk.js";import"./FloatingRootStore-LyiEKf0l.js";import"./useOpenChangeComplete-BwGWjLw_.js";import"./useAnimationFrame-DJlJwFVj.js";import"./useTransitionStatus-DUmdn6aK.js";import"./store-DdxhJapr.js";import"./useValueAsRef-BSBUC7yl.js";import"./safePolygon-DoXoHDdo.js";import"./useFocus-CshBwE5w.js";import"./usePopupHandleStore-B0W7BehM.js";import"./FloatingPortalLite-D-UzxCMj.js";import"./usePositioner-AN-MOvSR.js";import"./DirectionContext-CKSJ0XQW.js";/* empty css                            */import"./PopoverPopup-BkD-V6PE.js";import"./useButton-CLntik08.js";import"./useTriggerFocusGuards-BUuOI8Jq.js";import"./useOpenInteractionType-C7ga23Y7.js";import"./inertValue-TlfOUCXb.js";import"./useTriggerSwitchTransition--I-mR-dS.js";import"./useAnchoredPopupScrollLock-DLoSyIyZ.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DhlZ8_28.js";import"./PreviewCardPopup-DEF-maZd.js";import"./use-group-length-DpqH5hbr.js";import"./ProxyLoader-BMngYEch.js";import"./useTranslation-B3C77Uty.js";import"./Typography-C8mjkZdM.js";import"./tooltip-D2oOsXMO.js";import"./x-B_IGVZT9.js";import"./chevron-down-DSLFFfBO.js";import"./check-DeM7WbxY.js";import"./DirectionProvider-VA6gJ4-s.js";import"./chevron-up-BJhOf9xm.js";import"./SelectSeparator-B2N1_wvd.js";import"./ListboxSeparator-bxpIsJMW.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CtK9112n.js";import"./getPseudoElementBounds-C56xzjwm.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-BNdsGf-G.js";import"./CompositeList-CEWjbYfm.js";import"./useCompositeListItem-CT3YTGHT.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-CXM_J4EY.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
