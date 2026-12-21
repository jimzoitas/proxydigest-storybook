import{j as i,r as m}from"./iframe-DZlfZxgh.js";import{S as l,F as p}from"./single-choice-filter-wq_mD5P9.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-veCxCfWI.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-DraF05fB.js";import"./createLucideIcon-DvlpatdI.js";import"./AccordionPanel-wfNGm85a.js";import"./useControlled-Cq1p8-0-.js";import"./useIsoLayoutEffect--hULFuDm.js";import"./useRenderElement-BatM94ws.js";import"./CompositeList-BvYTl8dj.js";import"./useCompositeListItem-PwCXdWTg.js";import"./useBaseUiId-CWs3DqZB.js";import"./reason-parts-QSjOkyVD.js";import"./useCollapsiblePanel-DGhVegw9.js";import"./useTransitionStatus-CAl2Hdxo.js";import"./useAnimationFrame-DWW5D_6g.js";import"./useOnMount-1wlILWuH.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-BZrRLMR1.js";import"./useValueAsRef-D5ESP1Wr.js";import"./useOpenChangeComplete-DDzNAQ3G.js";import"./index-rqOjVtDJ.js";import"./index-BWr3JY0l.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-0adXIdgO.js";import"./RadioGroup-DftrYT5u.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-BEyKBp-s.js";import"./CompositeRoot-CEIeoKIX.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-DfkWVFdp.js";import"./CompositeItem-eq71iws3.js";import"./useCompositeItem-NKWU8bQx.js";import"./FieldItemContext-oHPmZ4lG.js";import"./useAriaLabelledBy-C7tAKX7Q.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-CSyC_kyA.js";import"./radio-group-BLy0CSFO.js";/* empty css                 */import"./check-BepVgiEf.js";import"./circle-Drlo9EkY.js";import"./RadioIndicator-CBxN_8om.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
