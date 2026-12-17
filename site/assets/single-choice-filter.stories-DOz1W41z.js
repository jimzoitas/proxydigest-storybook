import{j as i,r as m}from"./iframe-8tNZV8IJ.js";import{S as l,F as p}from"./single-choice-filter-EJqtznEd.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-BrKkVISE.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-MeuRWg0T.js";import"./createLucideIcon-1Q_U0Jfj.js";import"./AccordionPanel-BiCYC0fs.js";import"./useControlled--Xpa4s09.js";import"./useIsoLayoutEffect-jgCkyva-.js";import"./useRenderElement-GtHj1aqf.js";import"./CompositeList-Bttj1zuf.js";import"./useCompositeListItem-Do23ei9r.js";import"./useBaseUiId-D3pNkOp5.js";import"./reason-parts-Cov85E2v.js";import"./useCollapsiblePanel-BugIIWRu.js";import"./useTransitionStatus-Bo_ZJ5Th.js";import"./useAnimationFrame-Bmkl5miu.js";import"./useOnMount-B6MmVUgy.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-B4N2b5wq.js";import"./useValueAsRef-ouEAwrOB.js";import"./useOpenChangeComplete-BQbYMbwR.js";import"./index-BF185eGC.js";import"./index-Uahv2QxO.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-DnIU5dO5.js";import"./RadioGroup-BWaoQkJm.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-BGLc2Rec.js";import"./CompositeRoot-CjFK1Bgq.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-Dwvp0TYC.js";import"./CompositeItem-BdwPspjr.js";import"./useCompositeItem-BlIZX4jf.js";import"./FieldItemContext-Cn3c3TpX.js";import"./useAriaLabelledBy-Co-wNgyH.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-uttbOMba.js";import"./radio-group-CO5AKFJk.js";/* empty css                 */import"./check-CHdgUAEW.js";import"./circle-SBNFeyMh.js";import"./RadioIndicator-BdRhjk-F.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
