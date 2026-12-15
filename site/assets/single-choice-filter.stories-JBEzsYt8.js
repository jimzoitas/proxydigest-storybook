import{j as i,r as m}from"./iframe-DPQBYHbS.js";import{S as l,F as p}from"./single-choice-filter-BEt4Eh88.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-C9OLDx_V.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-B0CjPuFG.js";import"./createLucideIcon-C57e4lWF.js";import"./AccordionPanel-C4KZUzwU.js";import"./useControlled-DzqfvdpJ.js";import"./useIsoLayoutEffect-D322mWzZ.js";import"./useRenderElement-qZWeweWk.js";import"./CompositeList-CUTHO7hQ.js";import"./useCompositeListItem-DwzHmvh-.js";import"./useBaseUiId-rGMvcBCx.js";import"./reason-parts-DDHw2apc.js";import"./useCollapsiblePanel-CrlenT6r.js";import"./useTransitionStatus-CRt7gWQj.js";import"./useAnimationFrame-wjsbGGwh.js";import"./useOnMount-BEW4WygX.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-CCs1BOoq.js";import"./useValueAsRef-DyCRRm18.js";import"./useOpenChangeComplete-CmvsLXTW.js";import"./index-DqjgsOZ5.js";import"./index-BXwVUhMj.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-MxsuoZcf.js";import"./RadioGroup-DzZ5QkWf.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-Cmn5tRWE.js";import"./CompositeRoot-BppDS4bi.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-DK6fXPio.js";import"./CompositeItem-j3A89G-h.js";import"./useCompositeItem-CSvo2v8u.js";import"./FieldItemContext-i1WdeBHo.js";import"./useAriaLabelledBy-BZ-RQL3X.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-Cb_wXTrx.js";import"./radio-group-BAhwhNPt.js";/* empty css                 */import"./check-CnIjjQ2t.js";import"./circle-DcQNZ1bV.js";import"./RadioIndicator-q6M9TdDA.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    value: "shared"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("radio", {
      name: "Shared with me"
    })).toBeChecked();
    await userEvent.click(canvas.getByRole("button", {
      name: "Clear Owner filter"
    }));
    await expect(canvas.getByRole("radio", {
      name: "All"
    })).toBeChecked();
    await expect(canvas.getByRole("button", {
      name: "Owner"
    })).toHaveFocus();
  }
}`,...a.parameters?.docs?.source}}};const ce=["Owner","RestoredSelection"];export{o as Owner,a as RestoredSelection,ce as __namedExportsOrder,pe as default};
