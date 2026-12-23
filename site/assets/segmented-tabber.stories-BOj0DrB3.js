import{j as e}from"./iframe-CCD7yW7m.js";import{b as h,a as i,T as y,S as x}from"./tabber-p5NUByv9.js";import{T as S,a as f,b as T}from"./tabber-story-Chih70xM.js";import{B as R}from"./box-_ZmYZJIv.js";import{B as A}from"./book-open-D_7wSy9X.js";import"./preload-helper-PPVm8Dsz.js";import"./tabs-rail-evpBDbeF.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./icon-BRarvBl2.js";import"./circle-alert-7i7u9DeV.js";import"./createLucideIcon-o2Gsw-4W.js";import"./triangle-alert-3XWl64e-.js";import"./indicator-BtgE0yhV.js";import"./tooltip-BCVkSSX9.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-Bvh9Iq_D.js";import"./ReactStore-DLRXfLhv.js";import"./index-BVd_80gc.js";import"./index-EMCozEzO.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DLl43Bcy.js";import"./useIsoLayoutEffect-DAwEiFTv.js";import"./useRenderElement-C6JOu2sW.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-D5IFsZ75.js";import"./with-selector-EIRVA5Bb.js";import"./FloatingRootStore-D_zeIpzC.js";import"./useOpenChangeComplete-DZOqWCdG.js";import"./useAnimationFrame-CmZA4fLQ.js";import"./useOnMount-CESId2e0.js";import"./useTimeout-CaNRHT8j.js";import"./useTransitionStatus-CfjW_Fn2.js";import"./store-DhkPVDBC.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-wovJ5DUe.js";import"./useBaseUiId-CTilaqLr.js";import"./safePolygon-Clyw6i1p.js";import"./useFocus-jAIr8oeA.js";import"./usePopupHandleStore-jJCzXYO7.js";import"./FloatingPortalLite-equ8SKcL.js";import"./usePositioner-C24Z4m0P.js";import"./DirectionContext-CdhVRKwb.js";import"./TabsList-CysGMUAu.js";import"./useControlled-0Aobam8_.js";import"./CompositeList-_0wN4VEJ.js";import"./useCompositeListItem-y6t22nN-.js";import"./CompositeRoot-CdtyDcN9.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./useButton-OgavLgYL.js";import"./useCompositeItem-B49503K3.js";import"./inertValue-B61LVso7.js";/* empty css                     */import"./clipboard-list-Hyz31fdE.js";import"./info-D73H1Haf.js";import"./radar-KQbHeMLO.js";import"./tag-C89Uj4IG.js";import"./sparkles-Ta5uyLrA.js";import"./flask-conical-C3QXWMoG.js";import"./package-C2IIC1QE.js";import"./layout-grid-B6RozY4l.js";const{expect:a,fn:H,userEvent:o,within:p}=__STORYBOOK_MODULE_TEST__,Ne={title:"Components/Navigation/Segmented Tabber",component:x,subcomponents:{SegmentedTabberList:y,SegmentedTabberTrigger:i,SegmentedTabberContent:h},tags:["autodocs"],parameters:{catalogueRuntime:"design-system",layout:"padded",docs:{description:{component:"Secondary section navigation within one shared container. Default uses 28px items, 1px container padding and a hairline border (32px overall at the default root size); Small uses 24px items (28px overall). Large preserves the former PillTabs geometry: 28px items, 14px text and a 36px container with 3px padding plus a 1px border per edge. Use Large to consolidate existing plain-string secondary navigation. All sizes use black on muted gold by default and white on black for strong emphasis. The selected segment has a transparent edge within its outlined tray in both themes. Label width is reserved at the selected weight. Root supports controlled value/onValueChange or uncontrolled defaultValue; List supports automatic activation or activateOnFocus=false. Trigger accepts label, optional leadingIcon/count/countLabel, iconOnly, disabled and status. Name each List with aria-label or aria-labelledby and match trigger/panel values. Supply countLabel when the count adds useful accessible context. Error/caution require a translated statusLabel; the status is described to assistive technology and does not disable navigation. Icon-only tabs keep their label as their accessible name, replace the glyph for error/caution and omit counts. Numeric zero is visible. Arrow/Home/End keys move focus; Enter/Space activate manual tabs. Rings appear only during keyboard navigation. The playground controls the first tab; hosts own panel content, validation, translations and counts."}},controls:{include:["size","value","label","leadingIcon","iconOnly","showCounter","count","status","statusLabel","disabled","activateOnFocus"]}},args:{size:"default",value:"summary",label:"Summary",leadingIcon:!1,iconOnly:!1,showCounter:!1,count:0,status:"default",statusLabel:"This section needs attention",disabled:!1,activateOnFocus:!0,onValueChange:H()},argTypes:{size:{control:"inline-radio",options:["default","small","large"],description:"Default is 32px overall; Small is 28px. Large preserves the former PillTabs 36px container and 14px text. Selection survives size changes."},value:{control:"select",options:["summary","details","contribution","radar","label"],description:"Controlled selection in this local interactive fixture. Clicks and keyboard navigation update the local value."},label:{control:"text",description:"Trigger label for the first tab. Plain text reserves selected-weight width and names icon-only tabs."},leadingIcon:{control:"boolean",if:{arg:"iconOnly",truthy:!1},description:"Playground only: provide the first tab's optional leadingIcon. Other tabs keep their configured icons."},iconOnly:{control:"boolean",description:"First tab only. Its label remains the accessible name; counts are omitted."},showCounter:{control:"boolean",if:{arg:"iconOnly",truthy:!1},description:"Playground only: supply or omit the first tab's optional count."},count:{control:"text",if:{arg:"iconOnly",truthy:!1},description:"First tab count; numeric zero and host-formatted strings are supported."},status:{control:"inline-radio",options:["default","error","caution"],description:"First tab status. Error and caution keep selection independent and require statusLabel."},statusLabel:{control:"text",if:{arg:"status",neq:"default"},description:"Translated status description linked to the first tab through aria-describedby."},disabled:{control:"boolean",description:"Disables activation of the first tab; arrow-key focus keeps it discoverable."},activateOnFocus:{control:"boolean",description:"List behavior. False moves focus without changing the panel until Enter or Space."},onValueChange:{control:!1}},render:r=>e.jsx(S,{kind:"segmented",...r})},m={},l={render:()=>e.jsx(f,{kind:"segmented"})},u={render:()=>e.jsx(T,{kind:"segmented"})},c={render:()=>e.jsx("div",{className:"pf-tabs-story-stack",children:["default","strong"].flatMap(r=>["small","default","large"].map(t=>{const n=`${t} size · ${r} emphasis`;return e.jsxs("div",{children:[e.jsx("p",{children:n}),e.jsx(x,{size:t,selectionEmphasis:r,defaultValue:"open",children:e.jsxs(y,{"aria-label":n,scrollable:!0,children:[e.jsx(i,{value:"open",label:"Open",count:3}),e.jsx(i,{value:"developed",label:"Developed",count:5}),e.jsx(i,{value:"parked",label:"Parked",count:1})]})})]},n)}))}),play:async({canvasElement:r})=>{const n=p(r).getAllByRole("tablist");await a(n).toHaveLength(6);const s=async k=>{const{getByRole:w}=p(k);await o.click(w("tab",{name:"Developed"})),await a(w("tab",{name:"Developed"})).toHaveAttribute("aria-selected","true"),await o.keyboard("{Home}"),await a(w("tab",{name:"Open"})).toHaveAttribute("aria-selected","true")};await s(n[0]),await s(n[3])}},b={args:{size:"large"},parameters:{docs:{description:{story:"Large uses 28px items, 14px text and a 36px container. Use it when consolidating the former PillTabs plain-string navigation. Use selectionEmphasis='strong' for higher contrast across the selected label, icon and count."}}}},d={render:()=>e.jsxs(x,{size:"large",selectionEmphasis:"strong",defaultValue:"workbench",children:[e.jsxs(y,{"aria-label":"Project areas",children:[e.jsx(i,{value:"workbench",label:"Workbench",leadingIcon:e.jsx(R,{}),count:2}),e.jsx(i,{value:"knowledge",label:"Knowledge",leadingIcon:e.jsx(A,{}),count:7})]}),e.jsx(h,{value:"workbench",children:"Project sections"}),e.jsx(h,{value:"knowledge",children:"Knowledge categories"})]}),play:async({canvasElement:r})=>{const t=p(r),n=t.getByRole("tab",{name:"Workbench"});await o.click(n),await o.keyboard("{ArrowRight}"),await a(t.getByRole("tab",{name:"Knowledge"})).toHaveAttribute("aria-selected","true"),await a(t.getByRole("tabpanel")).toHaveTextContent("Knowledge categories")}},g={render:()=>e.jsx(f,{kind:"segmented"}),play:async({canvasElement:r})=>{const t=p(r),n=t.getByRole("tab",{name:"Summary"});await o.click(n),await o.hover(n),await o.keyboard("{ArrowRight}"),await a(t.getByRole("tab",{name:"Details"})).toHaveFocus(),await a(t.getByRole("tabpanel")).toHaveTextContent("Details panel"),await o.keyboard("{ArrowRight}{ArrowRight}");const s=t.getByRole("tab",{name:"Unavailable"});await a(s).toHaveFocus(),await a(s).toHaveAttribute("aria-disabled","true"),await a(t.getByRole("tabpanel")).toHaveTextContent("Ingredient Contribution panel"),await o.keyboard("{ArrowRight}"),await a(t.getByRole("tab",{name:"Overview"})).toHaveFocus(),await a(t.getByRole("tabpanel")).toHaveTextContent("Overview panel"),await o.keyboard("{Home}"),await a(n).toHaveFocus(),await a(n).toHaveAttribute("aria-selected","true"),await a(s).toHaveAttribute("aria-selected","false")}},v={args:{activateOnFocus:!1},play:async({canvasElement:r})=>{const t=p(r),n=t.getByRole("tab",{name:"Summary"}),s=t.getByRole("tab",{name:"Details"});await o.click(n),await o.keyboard("{ArrowRight}"),await a(s).toHaveFocus(),await a(n).toHaveAttribute("aria-selected","true"),await o.keyboard("{Enter}"),await a(s).toHaveAttribute("aria-selected","true"),await a(t.getByRole("tabpanel")).toHaveTextContent("Details panel")}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:"{}",...m.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <TabberStateSpecimen kind="segmented" />
}`,...l.parameters?.docs?.source},description:{story:"No authored play: all numbered anatomy targets coexist in the actual components.",...l.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => <TabberSizeSpecimens kind="segmented" />
}`,...u.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-tabs-story-stack">
      {(["default", "strong"] as const).flatMap(selectionEmphasis => (["small", "default", "large"] as const).map(size => {
      const label = \`\${size} size · \${selectionEmphasis} emphasis\`;
      return <div key={label}>
              <p>{label}</p>
              <SegmentedTabber size={size} selectionEmphasis={selectionEmphasis} defaultValue="open">
                <SegmentedTabberList aria-label={label} scrollable>
                  <SegmentedTabberTrigger value="open" label="Open" count={3} />
                  <SegmentedTabberTrigger value="developed" label="Developed" count={5} />
                  <SegmentedTabberTrigger value="parked" label="Parked" count={1} />
                </SegmentedTabberList>
              </SegmentedTabber>
            </div>;
    }))}
    </div>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const lists = canvas.getAllByRole("tablist");
    await expect(lists).toHaveLength(6);
    const switchAndRestore = async (list: HTMLElement) => {
      const {
        getByRole
      } = within(list);
      await userEvent.click(getByRole("tab", {
        name: "Developed"
      }));
      await expect(getByRole("tab", {
        name: "Developed"
      })).toHaveAttribute("aria-selected", "true");
      await userEvent.keyboard("{Home}");
      await expect(getByRole("tab", {
        name: "Open"
      })).toHaveAttribute("aria-selected", "true");
    };
    await switchAndRestore(lists[0]);
    await switchAndRestore(lists[3]);
  }
}`,...c.parameters?.docs?.source},description:{story:"Select a status in any row to compare both emphases without changing size.",...c.parameters?.docs?.description}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    size: "large"
  },
  parameters: {
    docs: {
      description: {
        story: "Large uses 28px items, 14px text and a 36px container. Use it when consolidating the former PillTabs plain-string navigation. Use selectionEmphasis='strong' for higher contrast across the selected label, icon and count."
      }
    }
  }
}`,...b.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <SegmentedTabber size="large" selectionEmphasis="strong" defaultValue="workbench">
      <SegmentedTabberList aria-label="Project areas">
        <SegmentedTabberTrigger value="workbench" label="Workbench" leadingIcon={<Box />} count={2} />
        <SegmentedTabberTrigger value="knowledge" label="Knowledge" leadingIcon={<BookOpen />} count={7} />
      </SegmentedTabberList>
      <SegmentedTabberContent value="workbench">
        Project sections
      </SegmentedTabberContent>
      <SegmentedTabberContent value="knowledge">
        Knowledge categories
      </SegmentedTabberContent>
    </SegmentedTabber>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const first = canvas.getByRole("tab", {
      name: "Workbench"
    });
    await userEvent.click(first);
    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByRole("tab", {
      name: "Knowledge"
    })).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel")).toHaveTextContent("Knowledge categories");
  }
}`,...d.parameters?.docs?.source},description:{story:"Use strong selection to distinguish a primary area from its sections.",...d.parameters?.docs?.description}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <TabberStateSpecimen kind="segmented" />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const first = canvas.getByRole("tab", {
      name: "Summary"
    });
    await userEvent.click(first);
    await userEvent.hover(first);
    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByRole("tab", {
      name: "Details"
    })).toHaveFocus();
    await expect(canvas.getByRole("tabpanel")).toHaveTextContent("Details panel");
    await userEvent.keyboard("{ArrowRight}{ArrowRight}");
    const unavailable = canvas.getByRole("tab", {
      name: "Unavailable"
    });
    await expect(unavailable).toHaveFocus();
    await expect(unavailable).toHaveAttribute("aria-disabled", "true");
    await expect(canvas.getByRole("tabpanel")).toHaveTextContent("Ingredient Contribution panel");
    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByRole("tab", {
      name: "Overview"
    })).toHaveFocus();
    await expect(canvas.getByRole("tabpanel")).toHaveTextContent("Overview panel");
    await userEvent.keyboard("{Home}");
    await expect(first).toHaveFocus();
    await expect(first).toHaveAttribute("aria-selected", "true");
    await expect(unavailable).toHaveAttribute("aria-selected", "false");
  }
}`,...g.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    activateOnFocus: false
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const first = canvas.getByRole("tab", {
      name: "Summary"
    });
    const next = canvas.getByRole("tab", {
      name: "Details"
    });
    await userEvent.click(first);
    await userEvent.keyboard("{ArrowRight}");
    await expect(next).toHaveFocus();
    await expect(first).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{Enter}");
    await expect(next).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel")).toHaveTextContent("Details panel");
  }
}`,...v.parameters?.docs?.source}}};const Ve=["Playground","Anatomy","StatesAndSizes","SelectionBySize","Large","StrongProjectAreas","KeyboardNavigation","ManualActivation"];export{l as Anatomy,g as KeyboardNavigation,b as Large,v as ManualActivation,m as Playground,c as SelectionBySize,u as StatesAndSizes,d as StrongProjectAreas,Ve as __namedExportsOrder,Ne as default};
