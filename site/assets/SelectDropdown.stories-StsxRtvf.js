import{j as m,r as d}from"./iframe-DqNC_tlw.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-DqlS06oX.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-HMO0Spmz.js";import"./index-B4zIzd6z.js";import"./index-DkcQbpoe.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-DI1hO39v.js";import"./overlay-events-BqL4nzDx.js";import"./multi-search-select-plFeEDwD.js";import"./field-presentation-SDEZ7_T3.js";import"./numeric-defaults-DQKumqOc.js";import"./command-parts-C6vdLkgz.js";import"./slot-Yp75R-NM.js";import"./useRender-DraDHNg4.js";import"./useRenderElement-CcpAQ9aQ.js";import"./Input-DBK1MpPj.js";import"./useIsoLayoutEffect-EzCssmyF.js";import"./useTimeout-B-OZUzqg.js";import"./useOnMount-BqYqLAen.js";import"./useSetFieldFocused-Ch-eCGNR.js";import"./useBaseUiId-CuZkhRxE.js";import"./reason-parts-CM5T-c6A.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CuUG9eYr.js";import"./search-BTNg9NCU.js";import"./createLucideIcon-BppfebZd.js";import"./popover-CBX4db1r.js";/* empty css                 */import"./overlay-anchored-C5zAmrwh.js";import"./TooltipProvider-r27Ql19-.js";import"./ReactStore-DJ-3Le2q.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-WZ7S1QoX.js";import"./with-selector-B7qxnJ4r.js";import"./FloatingRootStore-BzQ5T8qA.js";import"./useOpenChangeComplete-c0epT2Oe.js";import"./useAnimationFrame-BIUgbLzP.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BUYQvmnA.js";import"./store-Bk1Fh4_-.js";import"./useValueAsRef-DOFESRJM.js";import"./safePolygon-Bh8GRAow.js";import"./useFocus-C1UI0sns.js";import"./usePopupHandleStore-Da_7loOc.js";import"./FloatingPortalLite-2ch51lbf.js";import"./usePositioner-DMfT9GMf.js";import"./DirectionContext-isFc8ise.js";/* empty css                            */import"./PopoverPopup-C4iYhQN1.js";import"./useButton-BWIwkOKy.js";import"./useTriggerFocusGuards-Bm7ak4D1.js";import"./useOpenInteractionType-BQ4yhFdB.js";import"./inertValue-HZvaOBeU.js";import"./useTriggerSwitchTransition-B49VMVg2.js";import"./useAnchoredPopupScrollLock-Bj8rPWyH.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-B8OyXvfS.js";import"./PreviewCardPopup-CdIlwAL6.js";import"./use-group-length-BMMtw0O-.js";import"./ProxyLoader-CoVxmqCJ.js";import"./useTranslation-B_Hr4w5Y.js";import"./Typography-Cdx8o_QW.js";import"./tooltip-CbkCCHfq.js";import"./x-DS9YF_dJ.js";import"./chevron-down-DPNI6wn5.js";import"./check-DsRhI8Gh.js";import"./DirectionProvider-PRLx2ekR.js";import"./chevron-up-BQ23GM2G.js";import"./SelectSeparator-Ca_n8uTJ.js";import"./ListboxSeparator-CdiQIIRA.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DDqVFbsE.js";import"./getPseudoElementBounds-0HnqljkT.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-BkIwNZN9.js";import"./CompositeList-Cw-Q4duq.js";import"./useCompositeListItem-C6co_5Jl.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-9R_IqAyn.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
