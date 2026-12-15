import{j as m,r as d}from"./iframe-EhZ2EXND.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-BbNqL15O.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-D8EVyNmP.js";import"./index-O8OuFb0B.js";import"./index-D-Wgo6up.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-hwne__H2.js";import"./overlay-events-BirQuKFd.js";import"./multi-search-select-DOeP6eUH.js";import"./field-presentation-CkxpjlFH.js";import"./numeric-defaults-C8oNDY07.js";import"./command-parts-D89hKXDl.js";import"./slot-C6BIhPQ8.js";import"./useRender-Cbky6-8l.js";import"./useRenderElement-C2ZhU_H_.js";import"./Input-FKLQhsD9.js";import"./useIsoLayoutEffect-D2stK-Tz.js";import"./useTimeout-DtXaRXCc.js";import"./useOnMount-DXWZEn5k.js";import"./useSetFieldFocused-BY2Xg4Tp.js";import"./useBaseUiId-DOk-gDSu.js";import"./reason-parts-d16WPuxj.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CfK0CWse.js";import"./search-BAzh9K2J.js";import"./createLucideIcon-BnKsvRgh.js";import"./popover-D7QQS3gC.js";/* empty css                 */import"./overlay-anchored-Bl3Yh8mX.js";import"./TooltipProvider-Ba5BdzhN.js";import"./ReactStore-BuSrID_r.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-D7Kdv4yB.js";import"./with-selector-CmkYO6pU.js";import"./FloatingRootStore-DnMDPQp2.js";import"./useOpenChangeComplete-DaYkeSFx.js";import"./useAnimationFrame-eh4myq2r.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BqHFLrUV.js";import"./store-9LquNHEg.js";import"./useValueAsRef-DOE9wSPE.js";import"./safePolygon-CAjSLD8X.js";import"./useFocus-CPF4HUeF.js";import"./usePopupHandleStore-MHNftCxu.js";import"./FloatingPortalLite-Dc9zwNOI.js";import"./usePositioner-DNgDPqw6.js";import"./DirectionContext-DuKD887B.js";/* empty css                            */import"./PopoverPopup-6gs_ueDk.js";import"./useButton-Byj8YCa6.js";import"./useTriggerFocusGuards-C5KvvuOD.js";import"./useOpenInteractionType-B810tntv.js";import"./inertValue-jxTtwpYZ.js";import"./useTriggerSwitchTransition-Cx_ghXrh.js";import"./useAnchoredPopupScrollLock-CmVoEnv1.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CD_qaQOa.js";import"./PreviewCardPopup-ELSK_byG.js";import"./use-group-length-CDuq0dd6.js";import"./ProxyLoader-B34TeR4F.js";import"./useTranslation-Ma9IPgW6.js";import"./Typography-BBraJxQW.js";import"./tooltip-DG1bx2Et.js";import"./x-dDt71hxu.js";import"./chevron-down-C-ESw2xx.js";import"./check-CcoHfIvb.js";import"./DirectionProvider-ByKY1NHb.js";import"./chevron-up-C-KVUAEU.js";import"./SelectSeparator-H1SYGySV.js";import"./ListboxSeparator-CbTCNJ3i.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CeOk_cwI.js";import"./getPseudoElementBounds-BJmF0DRm.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-BPL76ihc.js";import"./CompositeList-DNnlCa87.js";import"./useCompositeListItem-Bdf36Wjn.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-BTPpIItq.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
