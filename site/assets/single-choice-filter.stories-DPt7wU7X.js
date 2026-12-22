import{j as i,r as m}from"./iframe-BoFvwZ_z.js";import{S as l,F as p}from"./single-choice-filter-wtWAKR5D.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-lf9V_U9_.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-gOnvCANw.js";import"./createLucideIcon-w4K3RC7v.js";import"./AccordionPanel-DVWQK3RE.js";import"./useControlled-BMcCD8Hy.js";import"./useIsoLayoutEffect-D9PLWPfG.js";import"./useRenderElement-BlTF8QMs.js";import"./CompositeList-DQPfbZ5x.js";import"./useCompositeListItem-DgMAAj7P.js";import"./useBaseUiId-Ban0aTrJ.js";import"./reason-parts-BrnBRUwd.js";import"./useCollapsiblePanel-gLvdEifJ.js";import"./useTransitionStatus-p027k2SE.js";import"./useAnimationFrame-S666-2mt.js";import"./useOnMount-Yhc9111a.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-CgmL7EOZ.js";import"./useValueAsRef-CX3BV7-N.js";import"./useOpenChangeComplete-JHrhsJtC.js";import"./index-qocHUfK2.js";import"./index-C2Vl5HY8.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-BIpOFsOv.js";import"./RadioGroup-YhQqarGN.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-BcB8nATV.js";import"./CompositeRoot-yU8xrg5o.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-BF8gwR1H.js";import"./CompositeItem-BlZIo6q3.js";import"./useCompositeItem-D55K-nBe.js";import"./FieldItemContext-DuiqQ8ji.js";import"./useAriaLabelledBy-D5QkkHjj.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-DA2Ri49U.js";import"./radio-group-B61n5Ufo.js";/* empty css                 */import"./check-Dy51aUtB.js";import"./circle-BSYL3bK-.js";import"./RadioIndicator-CCbIvV7y.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
