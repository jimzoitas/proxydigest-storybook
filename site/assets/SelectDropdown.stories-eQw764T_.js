import{j as m,r as d}from"./iframe-DZlfZxgh.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-BBZdhAUE.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-BVDBqvvb.js";import"./index-rqOjVtDJ.js";import"./index-BWr3JY0l.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-DQqchX1Y.js";import"./overlay-events-DhPd2PaS.js";import"./multi-search-select-ChPDx4e0.js";import"./field-presentation-C-cj5MZU.js";import"./numeric-defaults-BBH2NAi5.js";import"./command-parts-B3XPaBkO.js";import"./slot-BABQliNN.js";import"./useRender-BCDGkYrN.js";import"./useRenderElement-BatM94ws.js";import"./Input-DMhLd5IK.js";import"./useIsoLayoutEffect--hULFuDm.js";import"./useTimeout-BZrRLMR1.js";import"./useOnMount-1wlILWuH.js";import"./useSetFieldFocused-BEyKBp-s.js";import"./useBaseUiId-CWs3DqZB.js";import"./reason-parts-QSjOkyVD.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CSyC_kyA.js";import"./search-B9cHX9tr.js";import"./createLucideIcon-DvlpatdI.js";import"./popover-0k-wHSfo.js";/* empty css                 */import"./overlay-anchored-Azgr4SxL.js";import"./TooltipProvider-BZzOQAt-.js";import"./ReactStore-CXBogrOo.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BIQakX7N.js";import"./with-selector-f2NV4ki9.js";import"./FloatingRootStore-l7P0TtTF.js";import"./useOpenChangeComplete-DDzNAQ3G.js";import"./useAnimationFrame-DWW5D_6g.js";import"./useTransitionStatus-CAl2Hdxo.js";import"./store-CLV0Y5XP.js";import"./useValueAsRef-D5ESP1Wr.js";import"./safePolygon-CgSLW6QN.js";import"./useFocus-B3Lu5daF.js";import"./usePopupHandleStore-CBnUUYIH.js";import"./FloatingPortalLite-Dt1FY6Jm.js";import"./usePositioner-zYdhqnYo.js";import"./DirectionContext-DfkWVFdp.js";/* empty css                            */import"./PopoverPopup-BNIFcMCC.js";import"./useButton-0adXIdgO.js";import"./useTriggerFocusGuards-DIh638s_.js";import"./useOpenInteractionType-B4zKsadQ.js";import"./inertValue-Bj0tOMAW.js";import"./useTriggerSwitchTransition-C69cl0Ii.js";import"./useAnchoredPopupScrollLock--tnzdbHD.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-D5Cux2pE.js";import"./PreviewCardPopup-DAJ_qegg.js";import"./use-group-length-D3mtCMr6.js";import"./ProxyLoader-dSuZXdgg.js";import"./useTranslation-Cx5iQgmp.js";import"./Typography-C2x8PeGp.js";import"./tooltip-Ca3sDTNG.js";import"./x-CYbIiRbu.js";import"./chevron-down-DraF05fB.js";import"./check-BepVgiEf.js";import"./DirectionProvider-CgiJ9rdA.js";import"./chevron-up-nnLFnjZb.js";import"./SelectSeparator-CQDYsozc.js";import"./ListboxSeparator-DhWdoe4S.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-Cq1p8-0-.js";import"./getPseudoElementBounds-D3XJehUd.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-BQNu9Q0e.js";import"./CompositeList-BvYTl8dj.js";import"./useCompositeListItem-PwCXdWTg.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-BXdRLEsx.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
