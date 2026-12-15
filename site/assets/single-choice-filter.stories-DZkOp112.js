import{j as i,r as m}from"./iframe-DQPk_lkD.js";import{S as l,F as p}from"./single-choice-filter-Cwwti4bS.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-B2bZ6qeb.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-C6d-ws9T.js";import"./createLucideIcon-DXBZklMx.js";import"./AccordionPanel-Dl_flcOW.js";import"./useControlled-DY8OgXOx.js";import"./useIsoLayoutEffect-DIDAU7Ts.js";import"./useRenderElement-LA8Pw3Xs.js";import"./CompositeList-wzd7QQPg.js";import"./useCompositeListItem-DQz6fzwh.js";import"./useBaseUiId-CVbxfn8b.js";import"./reason-parts-t_QCZGwm.js";import"./useCollapsiblePanel-gX9DsdNB.js";import"./useTransitionStatus-BOa8gnbI.js";import"./useAnimationFrame-3xBXWaCo.js";import"./useOnMount-BQCHLa71.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-D6J2Kv-f.js";import"./useValueAsRef-CNGOocKC.js";import"./useOpenChangeComplete-DwmugKcd.js";import"./index-cy-sKjrC.js";import"./index-4pwmwFHr.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-DNfRZ6wq.js";import"./RadioGroup-d7vXM80S.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-CeH2DQiS.js";import"./CompositeRoot-CLYtxfj_.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-DcQ9o1pB.js";import"./CompositeItem-CZATdcEJ.js";import"./useCompositeItem-D5zM_XtF.js";import"./FieldItemContext-D6pczBvc.js";import"./useAriaLabelledBy-_K9RRHrW.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-yKvcCFmo.js";import"./radio-group-B8Y4IlBx.js";/* empty css                 */import"./check-DL85SzBw.js";import"./circle-CXvkAYWD.js";import"./RadioIndicator-D_65O9Qb.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
