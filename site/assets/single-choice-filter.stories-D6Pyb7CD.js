import{j as i,r as m}from"./iframe-DPaEzrMo.js";import{S as l,F as p}from"./single-choice-filter-BgEaLDL7.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-CvRRi3Fa.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-CZkxWCSZ.js";import"./createLucideIcon-BUKqAUcn.js";import"./AccordionPanel-3o-3dwFS.js";import"./useControlled-Br8Ghq1M.js";import"./useIsoLayoutEffect-rhUGIzHj.js";import"./useRenderElement-CzBTMrVL.js";import"./CompositeList-DZtzXdXC.js";import"./useCompositeListItem-DLuNV0gu.js";import"./useBaseUiId-B_fGnev6.js";import"./reason-parts-D0OCKYtD.js";import"./useCollapsiblePanel-5dV56oCe.js";import"./useTransitionStatus-CEjBXVWN.js";import"./useAnimationFrame-DW6jE8Sh.js";import"./useOnMount-DD-hxsCY.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-8HAifabT.js";import"./useValueAsRef-Bwbc20dV.js";import"./useOpenChangeComplete-CMFvBmYv.js";import"./index-CL9PZhoh.js";import"./index-DsHS2ARA.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-BcysyLJh.js";import"./RadioGroup-WzTNoo6a.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-omHOk2Sp.js";import"./CompositeRoot-CV9eUk5h.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-BKURTUlF.js";import"./CompositeItem-BW0OLjIH.js";import"./useCompositeItem-CDlLX6da.js";import"./FieldItemContext-VxZVC8KG.js";import"./useAriaLabelledBy-4kOC8mW9.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-D8Fa4_kB.js";import"./radio-group-BjspuLIA.js";/* empty css                 */import"./check-DYVDknI5.js";import"./circle-DgyzZFGA.js";import"./RadioIndicator-9vOKGBYn.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
