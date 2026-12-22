import{j as a}from"./iframe-DS38tlwA.js";/* empty css                      */import{u as d,p as l}from"./store-LBNuoH0U.js";import{B as v}from"./button-C78Rqnnj.js";import{A as c}from"./autosave-status-CW7cLyug.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-D9H-x1Dx.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-CMoXMjMO.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-C7BkzSEe.js";import"./createLucideIcon-B5f6it8c.js";import"./scale-Bwazp1nf.js";import"./flask-conical-Drhagsn7.js";import"./square-pen-DhzUQm9U.js";import"./index-zkkMygtY.js";import"./index-woNNJcVp.js";import"./index-BVyozNeY.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-GiT_7ipc.js";import"./useRender-CqMLDYTE.js";import"./useRenderElement-DhT0WgEh.js";import"./Indicator-BdA9YJG4.js";import"./cn-a2cGjBH1.js";import"./Button-Dl31Z0Ob.js";import"./useButton-92HJYP5o.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-D3-usqtk.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Cn1P_sLs.js";import"./utils-M6QGW1UD.js";import"./TooltipProvider-NevY1d4P.js";import"./ReactStore-wVlTanvr.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-8kWFBmGR.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-nnyMRiJU.js";import"./with-selector-qgj8eU0E.js";import"./FloatingRootStore-DWTq_RwN.js";import"./useOpenChangeComplete-BH5pI6rK.js";import"./useAnimationFrame-BboKuPlh.js";import"./useOnMount-Dd8B6dOM.js";import"./useTimeout-Dzw9xdNq.js";import"./useTransitionStatus-CPuZAShk.js";import"./store-CXbDNlSx.js";import"./useValueAsRef-BtW20yCi.js";import"./useBaseUiId-CU9BbGyA.js";import"./safePolygon-DSXWwRD2.js";import"./useFocus-gBsq5RNF.js";import"./usePopupHandleStore-D3MYV5ny.js";import"./FloatingPortalLite-BD1XrpWY.js";import"./usePositioner-NEsAVv8F.js";import"./DirectionContext-C3_Dp3lr.js";import"./ProxyLoader-CPRqmgJ4.js";import"./numeric-defaults-sbxQajHi.js";import"./useTranslation-DZXuPg8t.js";import"./circle-check-Dw69oVzJ.js";import"./circle-alert-CBS-vFXN.js";const{expect:o,userEvent:e,within:m}=__STORYBOOK_MODULE_TEST__,Ut={title:"Patterns/Autosave",tags:["autodocs"],id:"proxy-reusables-autosavestatus",component:c,args:{entityKey:"formula"},parameters:{store:{preloadedState:{ui:{showUpdateErrors:{formula:["Recipe name is required","Select at least one ingredient"]}}}}}};function S(){const p=d();return a.jsxs("section",{className:"pf-story-stack","aria-label":"Recipe save feedback",children:[a.jsxs("div",{className:"pf-story-toolbar",children:[a.jsx("span",{children:"Oat drink"}),a.jsx(c,{entityKey:"formula"})]}),a.jsx("div",{className:"pf-story-wrapping-actions",children:["loading","success","error","idle"].map(t=>a.jsx(v,{variant:"outline",onClick:()=>p(l({key:"formula",value:t})),children:t},t))})]})}const r={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"loading"}}}}}},n={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"success"}}}}}},i={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"error"}}}}}},s={render:()=>a.jsx(S,{}),play:async({canvasElement:p})=>{const t=m(p);await e.click(t.getByRole("button",{name:"loading"})),await o(t.getByRole("status")).toHaveTextContent("Saving…"),await e.click(t.getByRole("button",{name:"success"})),await o(t.getByRole("status")).toHaveTextContent("Saved"),await e.click(t.getByRole("button",{name:"error"}));const u=t.getByRole("button",{name:"Save failed. Show details"});await e.tab({shift:!0}),await e.tab({shift:!0}),await e.tab({shift:!0}),await o(await m(document.body).findByRole("tooltip")).toHaveTextContent("Recipe name is required"),await e.keyboard("{Escape}"),await o(u).toHaveFocus()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  parameters: {
    store: {
      preloadedState: {
        ui: {
          showUpdateState: {
            formula: "loading"
          }
        }
      }
    }
  }
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  parameters: {
    store: {
      preloadedState: {
        ui: {
          showUpdateState: {
            formula: "success"
          }
        }
      }
    }
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: {
    store: {
      preloadedState: {
        ui: {
          showUpdateState: {
            formula: "error"
          }
        }
      }
    }
  }
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <SaveJourney />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "loading"
    }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Saving…");
    await userEvent.click(canvas.getByRole("button", {
      name: "success"
    }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Saved");
    await userEvent.click(canvas.getByRole("button", {
      name: "error"
    }));
    const details = canvas.getByRole("button", {
      name: "Save failed. Show details"
    });
    await userEvent.tab({
      shift: true
    });
    await userEvent.tab({
      shift: true
    });
    await userEvent.tab({
      shift: true
    });
    await expect(await within(document.body).findByRole("tooltip")).toHaveTextContent("Recipe name is required");
    await userEvent.keyboard("{Escape}");
    await expect(details).toHaveFocus();
  }
}`,...s.parameters?.docs?.source}}};const Ht=["Saving","Saved","Failed","StateJourney"];export{i as Failed,n as Saved,r as Saving,s as StateJourney,Ht as __namedExportsOrder,Ut as default};
